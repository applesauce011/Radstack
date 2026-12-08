import { getPremiumCardCount } from './index.js'

const CARD_COUNT = `${getPremiumCardCount()}+ flashcards`

export const PLANS = [
  {
    id: '3month',
    label: '3 Months',
    tagline: 'The Cram Protocol',
    price: '$49',
    period: 'one-time',
    perDay: '$0.54 / day',
    priceEnvKey: 'VITE_STRIPE_PRICE_3MONTH',
    badge: null,
    highlight: false,
    features: [
      'Full access for 90 days',
      'All 12 subspecialties',
      CARD_COUNT,
      'Unlimited Differential Sprint',
      'Study Coach daily review plan',
      'All Cheat Sheets unlocked',
      'Progress tracking',
    ],
  },
  {
    id: '12month',
    label: '12 Months',
    tagline: 'The Board Year',
    price: '$129',
    period: 'one-time',
    perDay: '$0.35 / day',
    priceEnvKey: 'VITE_STRIPE_PRICE_12MONTH',
    badge: 'Most Popular',
    highlight: true,
    features: [
      'Full access for 1 year',
      'All 12 subspecialties',
      CARD_COUNT,
      'Unlimited Differential Sprint',
      'Study Coach daily review plan',
      'All Cheat Sheets unlocked',
      'Progress tracking',
    ],
  },
  {
    id: '4year',
    label: '4 Years',
    tagline: 'The Complete Study',
    price: '$299',
    period: 'one-time',
    perDay: '$0.20 / day',
    priceEnvKey: 'VITE_STRIPE_PRICE_4YEAR',
    badge: null,
    highlight: false,
    features: [
      'Full access for 4 years',
      'All 12 subspecialties',
      CARD_COUNT,
      'Unlimited Differential Sprint',
      'Study Coach daily review plan',
      'All Cheat Sheets unlocked',
      'All future content included',
    ],
  },
]

export function getPriceId(envKey) {
  const map = {
    VITE_STRIPE_PRICE_3MONTH:  import.meta.env.VITE_STRIPE_PRICE_3MONTH,
    VITE_STRIPE_PRICE_12MONTH: import.meta.env.VITE_STRIPE_PRICE_12MONTH,
    VITE_STRIPE_PRICE_4YEAR:   import.meta.env.VITE_STRIPE_PRICE_4YEAR,
  }
  return map[envKey]
}

export function getPlanById(id) {
  return PLANS.find(p => p.id === id) ?? null
}
