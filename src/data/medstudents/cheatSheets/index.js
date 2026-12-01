import { foundationsSheet } from './sheets/foundations.js'
import { physicsSafetySheet } from './sheets/physics-safety.js'
import { orderingCommunicatingSheet } from './sheets/ordering-communicating.js'
import { crossSectionalAnatomySheet } from './sheets/cross-sectional-anatomy.js'
import { preRotationPrepSheet } from './sheets/pre-rotation-prep.js'

// howToReadSheet is NOT included here on purpose — it lives on its own
// top-level nav destination (/medstudents/how-to-read, see
// MedStudentHowToReadPage.jsx) rather than as a tab buried in Cheat Sheets.
// Re-export it from here too so anything importing from this index can
// still reach it without reaching into sheets/ directly.
export { howToReadSheet } from './sheets/how-to-read.js'

export const MEDSTUDENT_CHEAT_SHEETS = [
  foundationsSheet,
  physicsSafetySheet,
  orderingCommunicatingSheet,
  crossSectionalAnatomySheet,
  preRotationPrepSheet,
]

export function getCheatSheet(id) {
  return MEDSTUDENT_CHEAT_SHEETS.find((s) => s.id === id) ?? null
}
