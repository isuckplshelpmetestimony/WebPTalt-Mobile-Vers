'use client'

import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const sections = [
  {
    id: 'observation',
    name: 'Observation',
    description: 'Document physical observations, posture, gait, and palpation findings'
  },
  {
    id: 'goals',
    name: 'Goals',
    description: 'Establish treatment goals including short-term and long-term objectives'
  },
  {
    id: 'assessment',
    name: 'Assessment',
    description: 'Provide clinical assessment, problem list, and overall evaluation'
  },
  {
    id: 'plan',
    name: 'Plan',
    description: 'Document treatment plan, recommendations, and frequency'
  }
]

export default function InitialEvaluationObjectivePage() {
  const router = useRouter()
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set())

  const toggleSection = (sectionId: string) => {
    const newCompleted = new Set(completedSections)
    if (newCompleted.has(sectionId)) {
      newCompleted.delete(sectionId)
    } else {
      newCompleted.add(sectionId)
    }
    setCompletedSections(newCompleted)
  }

  const allComplete = completedSections.size === sections.length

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
        <h2 className={styles.title}>Objective</h2>
        <span className={styles.progress}>1 of 1</span>
      </header>

      <main className={styles.content}>
        {sections.map((section) => {
          const isCompleted = completedSections.has(section.id)

          return (
            <button
              key={section.id}
              className={styles.sectionCard}
              onClick={() => {
                const routes: Record<string, string> = {
                  'observation': '/initial-evaluation/objective/observation',
                  'goals': '/initial-evaluation/objective/goals',
                  'assessment': '/initial-evaluation/objective/assessment',
                  'plan': '/initial-evaluation/objective/plan'
                }
                
                if (routes[section.id]) {
                  router.push(routes[section.id])
                } else {
                  toggleSection(section.id)
                }
              }}
            >
              <div className={styles.cardContent}>
                <h3 className={styles.sectionName}>{section.name}</h3>
                <p className={styles.description}>{section.description}</p>
              </div>
              {isCompleted && (
                <Check className={styles.checkmark} size={24} />
              )}
            </button>
          )
        })}

        {allComplete && (
          <button 
            className={styles.submitButton}
            onClick={() => router.push('/initial-evaluation/review')}
          >
            Review & Submit
          </button>
        )}
      </main>
    </div>
  )
}

