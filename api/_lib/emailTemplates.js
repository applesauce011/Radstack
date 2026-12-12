// Builds subject/html/text for every automated lifecycle email. Copy
// style matches the existing copy-paste templates in
// src/components/admin/AdminEmailTemplates.jsx (short, no em dashes,
// signed "The RadiologyStack Team") — these are the automated versions
// of the same few emails, personalized instead of hand-filled.

import { PLANS } from '../../src/data/plans.js'

const WELCOME_DISCOUNT_PERCENT = 20 // mirrors PricingPage.jsx's WELCOME_DISCOUNT_PERCENT

function formatDiscounted(priceStr) {
  const n = Number(priceStr.replace(/[^0-9.]/g, ''))
  const discounted = n * (1 - WELCOME_DISCOUNT_PERCENT / 100)
  return `$${discounted.toFixed(2).replace(/\.00$/, '')}`
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Branded, with enough visual structure (card, border, accent bar, a
// real button) to read as professionally designed, while staying well
// short of a heavy marketing template — no banner images, no big color
// blocks, real text throughout. That line is what actually matters for
// spam filtering, not the presence of a logo or a button. LINK_COLOR is
// a darker cyan than the site's bright --accent-cyan (#22D3EE), which
// doesn't have enough contrast on white.
const LOGO_URL = `${process.env.VITE_APP_URL}/logo-mark.jpg`
const LINK_COLOR = '#0E7490'
const ACCENT_CYAN = '#22D3EE'

function brandLinks(line) {
  return line
    .replace(/<a href=/g, `<a style="color:${LINK_COLOR};font-weight:600;text-decoration:underline;" href=`)
    .replace(/<del>/g, '<del style="color:#999;">')
}

function ctaButtonHtml(cta) {
  if (!cta) return ''
  return `<div style="margin:4px 0 28px 0;">
      <a href="${cta.url}" style="display:inline-block;background:${LINK_COLOR};color:#ffffff;font-weight:700;font-size:14px;padding:13px 28px;border-radius:8px;text-decoration:none;">${cta.label} &rarr;</a>
    </div>`
}

// `bodyLines` render before the CTA button, `closingLines` after it
// (e.g. "any questions? hit reply" + the signoff) — so the button sits
// right under the main pitch instead of after the sign-off, which is
// where it'd land if everything were one flat list.
function wrapHtml({ bodyLines, cta, closingLines = [], unsubscribeUrl }) {
  const para = line => `<p style="margin:0 0 16px 0;">${brandLinks(line)}</p>`

  return `<!DOCTYPE html>
<html>
  <body style="background:#f4f4f4;margin:0;padding:40px 16px;font-family:-apple-system,Helvetica,Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
        <div style="height:4px;background:linear-gradient(90deg,${ACCENT_CYAN},${LINK_COLOR});"></div>
        <div style="padding:36px 32px;font-size:15px;line-height:1.6;color:#1a1a1a;">
          <div style="margin:0 0 28px 0;">
            <img src="${LOGO_URL}" alt="RadiologyStack" width="28" height="28" style="width:28px;height:28px;border-radius:6px;object-fit:cover;border:1.5px solid rgba(34,211,238,0.55);vertical-align:middle;">
            <span style="font-weight:700;font-size:16px;color:#1a1a1a;vertical-align:middle;margin-left:8px;">Radiology<span style="color:${LINK_COLOR};">Stack</span></span>
          </div>
          ${bodyLines.map(para).join('\n')}
          ${ctaButtonHtml(cta)}
          ${closingLines.map(para).join('\n')}
          <p style="margin:8px 0 0 0;padding-top:20px;border-top:1px solid #eee;font-size:12px;color:#999;">
            <a href="${unsubscribeUrl}" style="color:#999;">Unsubscribe from these emails</a>
          </p>
        </div>
      </div>
      <p style="text-align:center;font-size:11px;color:#aaa;margin:20px 0 0 0;">RadiologyStack &middot; radiologystack.com</p>
    </div>
  </body>
</html>`
}

function wrapText({ bodyLines, cta, closingLines = [], unsubscribeUrl }) {
  const parts = [
    ...bodyLines.map(stripTags),
    ...(cta ? [`${cta.label}: ${cta.url}`] : []),
    ...closingLines.map(stripTags),
  ]
  return `${parts.join('\n\n')}\n\n---\nUnsubscribe: ${unsubscribeUrl}`
}

function stripTags(html) {
  return html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')
}

const SIGNOFF = 'The RadiologyStack Team'

// ── Welcome (sent right after signup) ───────────────────────────
export function welcomeEmail({ firstName, pricingUrl, unsubscribeUrl }) {
  const subject = `Welcome to RadiologyStack, ${firstName}`
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `Welcome to RadiologyStack. Your account's ready to go.`,
    `A few free decks are open right now. Full access unlocks 1300+ flashcards across all 12 subspecialties, unlimited differential sprints, and every cheat sheet. Your personalized Study Coach is ready to identify your weak spots and build around what you actually need to work on.`,
  ]
  const closingLines = [`Any questions at all, just hit reply.`, SIGNOFF]
  const cta = { label: 'See Plans', url: pricingUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── No purchase after signup, touch 1 (day 3) ───────────────────
// The 20% discount (the same "welcome-back" coupon
// PricingPage.jsx/create-checkout.js already auto-apply for
// never-purchased users) is eligible within minutes of a prior pricing
// visit, so it's included from this first touch rather than held back.
export function noPurchaseNudgeEmail({ firstName, pricingUrl, unsubscribeUrl }) {
  const subject = `${firstName}, still deciding? Here's ${WELCOME_DISCOUNT_PERCENT}% off`
  const priceLines = PLANS.map(p => `${p.label}: <del>${p.price}</del> → ${formatDiscounted(p.price)}`)
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `You signed up for RadiologyStack a few days ago but haven't picked up a plan yet.`,
    `Right now you're missing the full library of 1300+ flashcards, unlimited Differential Sprint, and Study Coach's daily review plan, the stuff that actually moves the needle before the Core.`,
    `The exam date isn't moving, so the sooner you start, the less you're cramming at the end.`,
    `Here's ${WELCOME_DISCOUNT_PERCENT}% off for a limited time, applied automatically at checkout, no code needed:`,
    priceLines.join('<br>'),
  ]
  const closingLines = [`Any questions at all, just hit reply.`, SIGNOFF]
  const cta = { label: 'See Plans', url: pricingUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── No purchase after signup, touch 2 (day 12) ──────────────────
// A second, more direct touch for anyone still undecided after the
// first — different joke, different framing (what they're missing
// rather than a soft check-in), same discount.
export function noPurchaseNudgeEmail2({ firstName, pricingUrl, unsubscribeUrl }) {
  const subject = `Still thinking it over, ${firstName}? Here's what you're missing`
  const priceLines = PLANS.map(p => `${p.label}: <del>${p.price}</del> → ${formatDiscounted(p.price)}`)
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `It's been a couple weeks since you signed up and there's still no plan on your account. No judgment, residency is busy, but here's what you're sitting on the sidelines for: 1300+ flashcards, unlimited Differential Sprint, Study Coach's daily plan, and every Cheat Sheet.`,
    `The Core gets closer every day whether or not you've started reviewing. The 20% discount is still on the table for a limited time, applied automatically at checkout, no code needed:`,
    priceLines.join('<br>'),
  ]
  const closingLines = [`Any questions at all, just hit reply.`, SIGNOFF]
  const cta = { label: 'See Plans', url: pricingUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── Expiring soon (reused for the 14-day, 3-day and day-of sends) ─
export function expiringSoonEmail({ firstName, daysRemaining, expiryDateLabel, cardsRemaining, pricingUrl, unsubscribeUrl }) {
  const whenPhrase = daysRemaining <= 0 ? 'today' : `in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}`
  const subject = daysRemaining <= 0
    ? 'Your RadiologyStack access expires today'
    : `Your RadiologyStack access expires ${whenPhrase}`

  const cardsLine = cardsRemaining > 0
    ? `You've still got ${cardsRemaining} card${cardsRemaining === 1 ? '' : 's'} left to get through, might be worth finishing up before then.`
    : null

  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `Just a heads up, your RadiologyStack access expires ${whenPhrase} (${expiryDateLabel}).`,
    ...(cardsLine ? [cardsLine] : []),
    `If you renew before it expires, the new time gets added on top of what you have left, you won't lose any days.`,
  ]
  const closingLines = [`Let me know if you have any questions.`, SIGNOFF]
  const cta = { label: 'Renew Now', url: pricingUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── Post-expiry win-back (20% off, only after expiry per user) ──
export function winBackEmail({ firstName, pricingUrl, unsubscribeUrl }) {
  const subject = 'Come back to RadiologyStack, 20% off'
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `Noticed your RadiologyStack access expired. A lot's been added since, Study Coach included, and I'd love to have you back.`,
    `Use code <strong>RENEW_20_9090</strong> for 20% off if you want to pick up where you left off.`,
  ]
  const closingLines = [`Your old progress is still saved, nothing's lost.`, SIGNOFF]
  const cta = { label: 'Renew Now', url: pricingUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── Inactivity re-engagement (paying user gone quiet) ───────────
// Only ever sent to someone with real, non-expiring-soon access (see
// cronHandler.js) — so this never competes with the expiring/win-back
// copy, which already covers the "access is about to lapse" angle.
export function inactivityNudgeEmail({ firstName, cardsRemaining, dashboardUrl, unsubscribeUrl }) {
  const subject = `${firstName}, haven't seen you in a while`
  const cardsLine = cardsRemaining > 0
    ? `You've still got ${cardsRemaining} card${cardsRemaining === 1 ? '' : 's'} sitting untouched, might be worth picking back up.`
    : `Looks like you've gotten through the deck already, nice work, could be worth a review pass before the Core.`
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    `It's been a couple weeks since you last studied on RadiologyStack. Your access and all your progress are still there, nothing's lost.`,
    cardsLine,
    `If you don't want to think about what to review, Study Coach will just tell you.`,
  ]
  const closingLines = [`Any questions at all, just hit reply.`, SIGNOFF]
  const cta = { label: 'Resume Studying', url: dashboardUrl }
  return {
    subject,
    html: wrapHtml({ bodyLines, cta, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, cta, closingLines, unsubscribeUrl }),
  }
}

// ── Feature announcement (admin-triggered broadcast) ─────────────
// `bodyText` is free text written by the admin in /admin, one
// paragraph per line — this just applies the same wrapper/signoff/
// unsubscribe footer so broadcasts look consistent with everything
// else instead of being a one-off format. No fixed CTA (admin's text
// can mention a link inline if they want one).
export function featureAnnouncementEmail({ firstName, subject, bodyText, unsubscribeUrl }) {
  const paragraphs = bodyText.split('\n').map(line => line.trim()).filter(Boolean)
  const bodyLines = [
    `Hi ${escapeHtml(firstName)},`,
    ...paragraphs.map(escapeHtml),
  ]
  const closingLines = [SIGNOFF]
  return {
    subject,
    html: wrapHtml({ bodyLines, closingLines, unsubscribeUrl }),
    text: wrapText({ bodyLines, closingLines, unsubscribeUrl }),
  }
}
