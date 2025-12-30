export const subjectiveSections = [
  { id: 'current-condition', name: 'Current Condition', route: '/initial-evaluation/subjective/current-condition' },
  { id: 'depression-screening', name: 'Depression Screening', route: '/initial-evaluation/subjective/depression-screening' },
  { id: 'social-drivers', name: 'Social Drivers of Health', route: '/initial-evaluation/subjective/social-drivers' },
  { id: 'elder-maltreatment', name: 'Elder Maltreatment', route: '/initial-evaluation/subjective/elder-maltreatment' },
  { id: 'falls', name: 'Falls', route: '/initial-evaluation/subjective/falls' },
  { id: 'bmi', name: 'BMI', route: '/initial-evaluation/subjective/bmi' },
  { id: 'urinary-incontinence', name: 'Urinary Incontinence', route: '/initial-evaluation/subjective/urinary-incontinence' },
  { id: 'dementia-assessment', name: 'Dementia Assessment & Support', route: '/initial-evaluation/subjective/dementia-assessment' },
  { id: 'diabetes', name: 'Diabetes', route: '/initial-evaluation/subjective/diabetes' },
  { id: 'pain-history', name: 'Pain History', route: '/initial-evaluation/subjective/pain-history' },
  { id: 'functional-status', name: 'Functional Status', route: '/initial-evaluation/subjective/functional-status' },
  { id: 'medical-history', name: 'Medical History', route: '/initial-evaluation/subjective/medical-history' }
]

export function getSectionNavigation(currentId: string) {
  const currentIndex = subjectiveSections.findIndex(s => s.id === currentId)
  const total = subjectiveSections.length
  const current = currentIndex + 1
  const prev = currentIndex > 0 ? subjectiveSections[currentIndex - 1] : null
  const next = currentIndex < total - 1 ? subjectiveSections[currentIndex + 1] : null
  
  return { current, total, prev, next }
}

