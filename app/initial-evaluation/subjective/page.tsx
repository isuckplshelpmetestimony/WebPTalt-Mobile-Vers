'use client'

// NOTE: This subjective section is currently disabled in the app flow.
// The app now routes directly to the objective section.
// This code is kept for future use if the subjective section needs to be re-enabled.

import { ArrowLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const sections = [
  {
    id: 'current-condition',
    name: 'Current Condition',
    route: '/initial-evaluation/subjective/current-condition'
  },
  {
    id: 'depression-screening',
    name: 'Depression Screening',
    route: '/initial-evaluation/subjective/depression-screening'
  },
  {
    id: 'social-drivers',
    name: 'Social Drivers of Health',
    route: '/initial-evaluation/subjective/social-drivers'
  },
  {
    id: 'elder-maltreatment',
    name: 'Elder Maltreatment',
    route: '/initial-evaluation/subjective/elder-maltreatment'
  },
  {
    id: 'falls',
    name: 'Falls',
    route: '/initial-evaluation/subjective/falls'
  },
  {
    id: 'bmi',
    name: 'BMI',
    route: '/initial-evaluation/subjective/bmi'
  },
  {
    id: 'urinary-incontinence',
    name: 'Urinary Incontinence',
    route: '/initial-evaluation/subjective/urinary-incontinence'
  },
  {
    id: 'dementia-assessment',
    name: 'Dementia Assessment & Support',
    route: '/initial-evaluation/subjective/dementia-assessment'
  },
  {
    id: 'diabetes',
    name: 'Diabetes',
    route: '/initial-evaluation/subjective/diabetes'
  },
  {
    id: 'pain-history',
    name: 'Pain History',
    route: '/initial-evaluation/subjective/pain-history'
  },
  {
    id: 'functional-status',
    name: 'Functional Status',
    route: '/initial-evaluation/subjective/functional-status'
  },
  {
    id: 'medical-history',
    name: 'Medical History',
    route: '/initial-evaluation/subjective/medical-history'
  }
]

export default function InitialEvaluationSubjectivePage() {
  const router = useRouter()

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button 
          className={styles.backButton}
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className={styles.title}>Subjective</h2>
        <span className={styles.progress}>1 of 2</span>
      </header>

      <main className={styles.content}>
        {sections.map((section, index) => (
          <button
            key={section.id}
            className={styles.sectionCard}
            onClick={() => router.push(section.route)}
          >
            <div className={styles.cardContent}>
              <span className={styles.sectionNumber}>{index + 1}</span>
              <h3 className={styles.sectionName}>{section.name}</h3>
            </div>
            <ChevronRight className={styles.chevron} size={24} aria-hidden="true" />
          </button>
        ))}
      </main>
    </div>
  )
}

