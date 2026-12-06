// ============================================================
// Med-Student Question Bank — Clerkship List
// ============================================================
// Deliberately independent of src/data/config.js's SUBSPECIALTY_CONFIG
// (resident radiology-subspecialty framing). Med students preparing for
// shelf exams think in terms of their clinical rotation, not radiology
// subspecialties, so this bank is organized by clerkship instead —
// Internal Medicine, Surgery, Pediatrics, OB/GYN, Neurology,
// Emergency Medicine + MSK.
//
// Zero shared code with the resident side: a future change to resident
// subspecialty colors/icons/labels can never affect this file.
// ============================================================

export const MSQB_SUBSPECIALTIES = [
  { id: 'internal-medicine', label: 'Internal Medicine', icon: 'stethoscope', color: '#F59E0B', colorDim: 'rgba(245,158,11,0.15)' },
  { id: 'surgery',           label: 'Surgery',           icon: 'scalpel', color: '#EF4444', colorDim: 'rgba(239,68,68,0.15)' },
  { id: 'pediatrics',        label: 'Pediatrics',        icon: 'teddy', color: '#22D3EE', colorDim: 'rgba(34,211,238,0.15)' },
  { id: 'obgyn',             label: 'OB/GYN',            icon: 'fetus', color: '#EC4899', colorDim: 'rgba(236,72,153,0.15)' },
  { id: 'neuro',             label: 'Neurology',         icon: 'brain', color: '#8B5CF6', colorDim: 'rgba(139,92,246,0.15)' },
  { id: 'emergency-msk',     label: 'Emergency & MSK',   icon: 'ambulance', color: '#10B981', colorDim: 'rgba(16,185,129,0.15)' },
]

export function getMsqbSubspecialty(id) {
  return MSQB_SUBSPECIALTIES.find(s => s.id === id)
}
