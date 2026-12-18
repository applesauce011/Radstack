// ============================================================
// Dashboard recommendation engine
// ============================================================
// Pure functions, computed client-side from data the Dashboard/Stats
// pages already load — no new DB reads beyond what the stores fetch
// at sign-in. See the plan this was built from for the full decision
// tree writeup; this file is that tree, implemented.
//
// Three things live here:
//   1. buildDailyTimeline  — merges Flashcards + Differential Sprint
//      dailyActivity logs into one "This Week" feed.
//   2. computeSubspecialtyInsights — per-subspecialty merged stats
//      (mastery, recent activity, recency) used by both the Dashboard
//      recommendation and the Stats page's "7d"/"Last touched" columns.
//   3. pickRecommendation — the narrative sentence + the 3 action-row
//      templates, picked from a 10-branch priority list.
// ============================================================

import { localDateKey } from '../store/progressStore'
import { SUBSPECIALTIES, getAccessibleCardsBySubspecialty } from '../data/index'
import { DIFFERENTIAL_SPRINT_QUESTION_BANK } from '../data/differentialSprint/questionBank'
import { DS_STATUS } from '../data/differentialSprint/types'
import { CHEAT_SHEETS, getCheatSheet } from '../data/cheatSheets'
import { FLASHCARDS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } from '../data/routes'

const DAY_MS = 86400000

export function getLastNDayKeys(n, from = new Date()) {
  const days = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(from)
    d.setDate(d.getDate() - i)
    days.push(localDateKey(d))
  }
  return days
}

function daysSince(timestampMs) {
  if (!timestampMs) return Infinity
  return Math.floor((Date.now() - timestampMs) / DAY_MS)
}

// Deterministic "random" pick — stable across re-renders within the same
// day, varies day to day and branch to branch, so the copy doesn't go
// stale from showing the exact same sentence every single day.
function seededPick(variants, seed) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0
  return variants[Math.abs(hash) % variants.length]
}

// ── 1. Unified daily timeline ──────────────────────────────────

export function buildDailyTimeline({ flashcardDaily, sprintDaily, days = 7 }) {
  return getLastNDayKeys(days).map(date => {
    const fc = flashcardDaily[date] ?? { total: 0, bySubspecialty: {} }
    const ds = sprintDaily[date] ?? { total: 0, bySubspecialty: {} }

    const bySubspecialty = {}
    for (const [id, c] of Object.entries(fc.bySubspecialty || {})) bySubspecialty[id] = (bySubspecialty[id] ?? 0) + c
    for (const [id, c] of Object.entries(ds.bySubspecialty || {})) bySubspecialty[id] = (bySubspecialty[id] ?? 0) + c

    let topSubspecialty = null, topCount = 0
    for (const [id, c] of Object.entries(bySubspecialty)) {
      if (c > topCount) { topCount = c; topSubspecialty = id }
    }

    return {
      date,
      total: fc.total + ds.total,
      flashcards: fc.total,
      sprint: ds.total,
      bySubspecialty,
      topSubspecialty,
      subspecialtyCount: Object.keys(bySubspecialty).length,
    }
  })
}

// ── 2. Per-subspecialty merged insights ────────────────────────

// Cheat sheets have no per-day view count (just a last-viewed timestamp),
// so a recent view is worth a flat bump rather than a per-review count —
// enough for a cheat-sheet-only session to register as "this week's
// activity" alongside flashcards/sprint, without letting a single view
// dwarf a real review streak.
const CHEAT_SHEET_RECENT_WEIGHT = 3

export function computeSubspecialtyInsights({
  hasAccess, hasAnatomyAccess,
  getStatsForCards, cardUpdatedAt,
  getStatsForQuestions, dsUpdatedAt,
  flashcardDaily, sprintDaily, recentDays = 7,
  getCheatSheetLastViewed = () => 0,
}) {
  const recentKeys = getLastNDayKeys(recentDays)

  return SUBSPECIALTIES.map(sub => {
    const cards = getAccessibleCardsBySubspecialty(sub.id, hasAccess, hasAnatomyAccess)
    const cardStats = getStatsForCards(cards)
    const pct = cardStats.total ? Math.round((cardStats.gotIt / cardStats.total) * 100) : 0

    const dsQuestions = DIFFERENTIAL_SPRINT_QUESTION_BANK.filter(q => q.subspecialties?.includes(sub.id))
    const dsStats = getStatsForQuestions(dsQuestions)
    const dsAttempted = dsStats.gotIt + dsStats.partial + dsStats.missed
    const dsPct = dsAttempted ? Math.round((dsStats.gotIt / dsAttempted) * 100) : 0

    const cardTimestamps = cards.map(c => cardUpdatedAt[c.id]).filter(Boolean)
    const dsTimestamps = dsQuestions.map(q => dsUpdatedAt[q.id]).filter(Boolean)
    const cheatSheetLastViewedAt = getCheatSheet(sub.id)?.file ? (getCheatSheetLastViewed(sub.id) || 0) : 0
    const lastTouchedAt = Math.max(0, ...cardTimestamps, ...dsTimestamps, cheatSheetLastViewedAt)
    const lastCardTouchAt = Math.max(0, ...cardTimestamps)
    const lastDsTouchAt = Math.max(0, ...dsTimestamps)

    let recentFlashcards = 0, recentSprint = 0
    for (const date of recentKeys) {
      recentFlashcards += flashcardDaily[date]?.bySubspecialty?.[sub.id] ?? 0
      recentSprint += sprintDaily[date]?.bySubspecialty?.[sub.id] ?? 0
    }
    const recentCheatSheet = cheatSheetLastViewedAt > 0 && daysSince(cheatSheetLastViewedAt) < recentDays
    const recentCount = recentFlashcards + recentSprint + (recentCheatSheet ? CHEAT_SHEET_RECENT_WEIGHT : 0)

    const totalSeen = cardStats.gotIt + cardStats.partial + cardStats.missed + dsAttempted

    return {
      id: sub.id,
      label: sub.label,
      icon: sub.icon,
      color: sub.color,
      colorDim: sub.colorDim,
      pct,
      cardStats,
      dsPct,
      dsStats,
      recentCount,
      recentFlashcards,
      recentSprint,
      recentCheatSheet,
      totalSeen,
      daysSinceTouched: daysSince(lastTouchedAt),
      daysSinceCardTouch: daysSince(lastCardTouchAt),
      daysSinceDsTouch: daysSince(lastDsTouchAt),
      hasToReview: cardStats.toReview > 0,
      hasUnseen: cardStats.unseen > 0,
      hasDsUnseen: dsStats.unseen > 0,
    }
  })
}

// ── 3. Recommendation: narrative sentence + action rows ────────

const WELCOME = [
  "Welcome! Study your first flashcards and this page will start tracking your progress and recommending what to focus on.",
  "Nothing tracked yet — work through a few cards and your personal recommendations will show up here.",
]

const LOW_DATA = [
  "Still gathering data — keep studying and patterns in your rotation will start showing up here.",
  "A few more study sessions and I'll be able to tell you what needs attention.",
]

function quietWeekSentences(stalest) {
  return [
    `You haven't studied this week — ${stalest.label} has been quiet the longest (${stalest.pct}% mastered). A good place to jump back in.`,
    `It's been a quiet week. Pick back up with ${stalest.label} — it's gone ${stalest.daysSinceTouched} days without a review.`,
    `Welcome back — ${stalest.label} is overdue for a visit (${stalest.pct}% mastered so far).`,
  ]
}

function onlyOneSentences(only, other) {
  return [
    `You've focused entirely on ${only.label} so far (${only.pct}% mastered) — worth branching into another subspecialty soon.`,
    `${only.label} is the only subspecialty you've started (${only.pct}% mastered).${other ? ` Consider trying ${other.label} next.` : ''}`,
  ]
}

function spreadSentences(count, weakest) {
  return [
    `You've touched ${count} subspecialties this week — a nice spread. ${weakest.label} could use a bit more attention: ${weakest.pct}% mastered, quiet for ${weakest.daysSinceTouched} days.`,
    `Good variety this week across ${count} subspecialties. ${weakest.label} is still your lowest at ${weakest.pct}%.`,
  ]
}

function joinLabels(labels) {
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`
}

// A split focus — e.g. GU and Nuclear Medicine each carrying ~45% of the
// week — where no single subspecialty clears "dominant" on its own, but
// together they clearly are this week's focus. Names all of them instead
// of picking one and treating the other as noise.
function focusWeekSentences(focusGroup, weakestInFocus) {
  const joined = joinLabels(focusGroup.map(f => f.label))
  return [
    `You've been deep in ${joined} this week — nice focused run. ${weakestInFocus.label} could use a bit more attention: ${weakestInFocus.pct}% mastered, and quiet for ${weakestInFocus.daysSinceTouched} days.`,
    `Good focus this week across ${joined}. Keep drilling in — ${weakestInFocus.label} is the one that could use more reps right now.`,
  ]
}

function goodShapeSentences(neverStarted) {
  if (neverStarted) {
    return [
      `Everything you've studied is in great shape. Ready to branch out? ${neverStarted.label} is still untouched.`,
    ]
  }
  return [
    "Everything's mastered and current — nice work. Consider a quick cheat-sheet pass just to keep it fresh.",
  ]
}

function dominantIsWeakestSentences(dominant) {
  return [
    `You've been focused on ${dominant.label} this week — exactly where the work is needed. Keep it up.`,
    `Good call focusing on ${dominant.label} — it's both your most-studied and least-mastered subspecialty right now.`,
  ]
}

function alreadyCoveredTodaySentences(dominant, weakest) {
  return [
    `Good coverage today across ${dominant.label} and ${weakest.label}. Keep rotating through both.`,
    `You've already given ${weakest.label} some attention today, on top of ${dominant.label}. Solid balance.`,
  ]
}

function staleButStrongSentence(dominant, stalest) {
  return `${dominant.label} has had most of your attention this week. ${stalest.label} is holding at ${stalest.pct}% but hasn't been reviewed in ${stalest.daysSinceTouched} days — a quick refresher would help it stick.`
}

function standardSentence(dominant, weakest) {
  return `You've been deep in ${dominant.label} this week — ${Math.round(dominant.sharePct)}% of your activity. ${weakest.label} could use some attention: ${weakest.pct}% mastered, and quiet for ${weakest.daysSinceTouched} days.`
}

const TIE_BREAK = (weakest) => [
  `A few subspecialties could use attention — ${weakest.label} is a good place to start.`,
]

// insights: computeSubspecialtyInsights() output. today: localDateKey() of
// the Dashboard's load time, used only to seed sentence variety and to
// detect "already touched today".
export function pickNarrative(insights, today = localDateKey()) {
  const withHistory = insights.filter(i => i.totalSeen > 0)
  const neverStarted = insights.filter(i => i.totalSeen === 0)
  const totalEverActions = insights.reduce((sum, i) => sum + i.totalSeen, 0)
  const totalRecentAll = withHistory.reduce((sum, i) => sum + i.recentCount, 0)

  // 1. Brand new user
  if (totalEverActions === 0) return seededPick(WELCOME, today)

  // 2. Too little data
  if (totalEverActions < 10) return seededPick(LOW_DATA, today)

  const byDaysSinceDesc = [...withHistory].sort((a, b) => b.daysSinceTouched - a.daysSinceTouched)
  const stalest = byDaysSinceDesc[0]

  // 3. No activity this week at all
  if (totalRecentAll === 0) return seededPick(quietWeekSentences(stalest), today + '3')

  // 4. Only one subspecialty ever touched
  if (withHistory.length === 1) {
    const other = neverStarted[0] ?? null
    return seededPick(onlyOneSentences(withHistory[0], other), today + '4')
  }

  // "Weakest" drives every recommendation below this point. Scope it to
  // what's actually in play this week first — a globally-weak, stale
  // subspecialty shouldn't override an active focus just because its
  // lifetime mastery % happens to be lowest. Only fall back to the full
  // history when nothing was touched this week (shouldn't happen past
  // branch 3, but kept as a safety net).
  const touchedThisWeek = withHistory.filter(i => i.recentCount > 0)
  const weakestPool = touchedThisWeek.length > 0 ? touchedThisWeek : withHistory
  const byPctAsc = [...weakestPool].sort((a, b) => a.pct - b.pct)
  const weakest = byPctAsc[0]

  const byRecentDesc = [...touchedThisWeek].sort((a, b) => b.recentCount - a.recentCount)
  const dominant = { ...byRecentDesc[0], sharePct: (byRecentDesc[0].recentCount / totalRecentAll) * 100 }

  // 5. No single subspecialty dominates on its own.
  if (dominant.sharePct < 40) {
    // A split focus (e.g. GU + Nucs each ~45%) is still a real focus, just
    // a shared one — check whether a small group together carries the
    // week before calling it "scattered."
    const focusGroup = []
    let focusShare = 0
    for (const i of byRecentDesc) {
      focusGroup.push(i)
      focusShare += (i.recentCount / totalRecentAll) * 100
      if (focusShare >= 65 || focusGroup.length >= 3) break
    }
    if (focusGroup.length >= 2) {
      const weakestInFocus = [...focusGroup].sort((a, b) => a.pct - b.pct)[0]
      return seededPick(focusWeekSentences(focusGroup, weakestInFocus), today + '5f')
    }
    return seededPick(spreadSentences(touchedThisWeek.length, weakest), today + '5')
  }

  // 6. Everything studied is in good shape (nothing weak, nothing stale)
  const needsAttention = withHistory.filter(i => i.pct < 90 || i.daysSinceTouched > 10)
  if (needsAttention.length === 0) {
    return seededPick(goodShapeSentences(neverStarted[0] ?? null), today + '6')
  }

  // 7. Dominant IS the weakest/stalest already
  if (dominant.id === weakest.id || dominant.id === stalest.id) {
    return seededPick(dominantIsWeakestSentences(dominant), today + '7')
  }

  // 8. Weakest already covered today
  const weakestTouchedToday = weakest.daysSinceTouched === 0
  if (weakestTouchedToday) {
    return seededPick(alreadyCoveredTodaySentences(dominant, weakest), today + '8')
  }

  // 9. Weak-but-fresh vs. strong-but-stale framing
  if (weakest.pct >= 70 && weakest.daysSinceTouched >= 21) {
    return staleButStrongSentence(dominant, weakest)
  }

  // 10. Tie-break fallback (ambiguous weakest/stalest)
  const closeContenders = withHistory.filter(
    i => Math.abs(i.pct - weakest.pct) <= 2 && Math.abs(i.daysSinceTouched - weakest.daysSinceTouched) <= 1
  )
  if (closeContenders.length > 2) return seededPick(TIE_BREAK(weakest), today + '10')

  return standardSentence(dominant, weakest)
}

// ── Action-row templates ────────────────────────────────────────

function pickFocusSubspecialty(insights) {
  const withHistory = insights.filter(i => i.totalSeen > 0)
  if (withHistory.length === 0) return insights[0]
  // Prefer the weakest among what's actually been touched this week, so
  // the action rows stay on this week's focus instead of jumping to an
  // unrelated, globally-weaker deck. Fall back to all-time weakest only
  // when nothing here was touched this week.
  const touchedThisWeek = withHistory.filter(i => i.recentCount > 0)
  const pool = touchedThisWeek.length > 0 ? touchedThisWeek : withHistory
  return [...pool].sort((a, b) => a.pct - b.pct)[0]
}

export function buildFlashcardsAction(insights) {
  const focus = pickFocusSubspecialty(insights)
  if (focus.hasToReview) {
    const n = focus.cardStats.toReview
    return {
      title: `Review ${n} ${focus.label} card${n !== 1 ? 's' : ''} you missed or half-knew`,
      subtitle: 'Flashcards · picked up where you left off',
      cta: 'Review →',
      href: flashcardsPath(focus.id),
    }
  }
  if (focus.hasUnseen) {
    return {
      title: `Start ${focus.cardStats.unseen} new ${focus.label} card${focus.cardStats.unseen !== 1 ? 's' : ''}`,
      subtitle: 'Flashcards · fresh ground',
      cta: 'Start →',
      href: flashcardsPath(focus.id),
    }
  }
  return {
    title: 'Revisit a mastered subspecialty to stay sharp',
    subtitle: 'Flashcards · nothing new queued up',
    cta: 'Browse →',
    href: FLASHCARDS_PATH,
  }
}

export function buildSprintAction(insights) {
  const everAttempted = insights.some(i => i.dsStats.gotIt + i.dsStats.partial + i.dsStats.missed > 0)
  const focus = pickFocusSubspecialty(insights.filter(i => i.dsStats.total > 0))
    ?? pickFocusSubspecialty(insights)

  if (!everAttempted) {
    return {
      title: 'Try Differential Sprint for the first time',
      subtitle: `Differential Sprint · ${focus.label} is a good place to start`,
      cta: 'Start →',
      href: DIFFERENTIALS_PATH,
    }
  }
  if (focus.hasDsUnseen) {
    return {
      title: `${focus.dsStats.unseen} ${focus.label} question${focus.dsStats.unseen !== 1 ? 's' : ''} — your weak spot`,
      subtitle: 'Differential Sprint · your weakest subspecialty',
      cta: 'Start →',
      href: DIFFERENTIALS_PATH,
    }
  }
  return {
    title: 'Keep your streak going — a fresh set awaits',
    subtitle: 'Differential Sprint · fresh set available',
    cta: 'Start →',
    href: DIFFERENTIALS_PATH,
  }
}

export function buildCheatSheetAction(insights, getLastViewed) {
  const focus = pickFocusSubspecialty(insights)
  const STALE_DAYS = 10

  const candidate = getCheatSheet(focus.id)?.file ? focus : null
  const fallbackSheet = candidate
    ? null
    : CHEAT_SHEETS.filter(s => s.file)
        .map(s => ({ s, lastViewed: getLastViewed(s.id) }))
        .sort((a, b) => a.lastViewed - b.lastViewed)[0]?.s

  const sheet = candidate ? { id: focus.id, label: focus.label } : (fallbackSheet ?? { id: 'nucs', label: 'Nuclear Medicine' })
  const lastViewed = getLastViewed(sheet.id)
  const daysSinceView = daysSince(lastViewed)

  if (!lastViewed) {
    return {
      title: `Check out the ${sheet.label} sheet`,
      subtitle: "Cheat Sheets · you haven't opened this one yet",
      cta: 'Open →',
      href: cheatSheetPath(sheet.id),
    }
  }
  if (daysSinceView >= STALE_DAYS) {
    return {
      title: `Refresh the ${sheet.label} sheet`,
      subtitle: `Cheat Sheets · last opened ${daysSinceView} days ago`,
      cta: 'Open →',
      href: cheatSheetPath(sheet.id),
    }
  }
  return {
    title: `Skim the ${sheet.label} sheet`,
    subtitle: 'Cheat Sheets · 3 min, high-yield facts only',
    cta: 'Open →',
    href: cheatSheetPath(sheet.id),
  }
}
