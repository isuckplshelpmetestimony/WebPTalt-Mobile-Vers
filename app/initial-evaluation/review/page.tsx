'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronDown, Check, Edit } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const sections = [
  // Subjective section disabled - kept for future use
  // {
  //   id: 'subjective',
  //   name: 'Subjective',
  //   preview: 'Patient reports lower back pain that started 2 weeks ago after lifting a heavy box. Pain is 6/10, worse with bending, better with rest. Patient has a history of...',
  //   fullText: 'Patient reports lower back pain that started 2 weeks ago after lifting a heavy box. Pain is 6/10, worse with bending, better with rest. Patient has a history of previous episodes of low back pain. Current condition includes decreased functional mobility. Onset date: 01/15/2024. Type of injury: Acute. Occupation: Construction worker. Previous treatments include rest and over-the-counter pain medication with minimal relief.'
  // },
  {
    id: 'objective',
    name: 'Objective',
    preview: 'Patient presents with forward head posture and slight right shoulder elevation. Gait is antalgic with decreased weight-bearing on the right lower extremity...',
    fullText: 'Patient presents with forward head posture and slight right shoulder elevation. Gait is antalgic with decreased weight-bearing on the right lower extremity. Palpation reveals tenderness over the right SI joint. ROM: Right shoulder flexion 0-150° with pain at end range. MMT: Right hip flexors 4/5 with pain. Special tests: FABER test positive on right. Neurological findings: Sensation intact, reflexes 2+ bilaterally.'
  },
  {
    id: 'goals',
    name: 'Goals',
    preview: 'Short-term goal: Reduce pain to 3/10 within 2 weeks. Long-term goal: Return to work without restrictions within 6 weeks. Patient goal: Resume...',
    fullText: 'Short-term goal: Reduce pain to 3/10 within 2 weeks through manual therapy and exercise intervention. Long-term goal: Return to work without restrictions within 6 weeks. Patient goal: Resume recreational activities including golf within 3 months. Improve functional mobility for activities of daily living.'
  },
  {
    id: 'assessment',
    name: 'Assessment',
    preview: 'Primary diagnosis: Lumbar strain (M54.5). Secondary: Right hip bursitis (M70.60). Patient also presents with decreased core stability. Patient is...',
    fullText: 'Primary diagnosis: Lumbar strain (M54.5). Secondary: Right hip bursitis (M70.60). Patient also presents with decreased core stability. Patient is responding well to initial treatment. Functional improvements noted in ADLs. Progress toward goals is on track. Overall assessment: Patient demonstrates good potential for recovery with continued physical therapy intervention. Prognosis is good.'
  },
  {
    id: 'plan',
    name: 'Plan',
    preview: 'Continue with manual therapy to right SI joint 2x/week. Progress to advanced core strengthening exercises. Patient education on proper lifting...',
    fullText: 'Continue with manual therapy to right SI joint 2x/week. Progress to advanced core strengthening exercises. Patient education on proper lifting techniques. Treatment frequency: 2x per week. Re-eval and PT recommended in 4 weeks. Other recommendations: Ergonomic evaluation, home exercise program compliance monitoring.'
  }
]

export default function ReviewPage() {
  const router = useRouter()
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())
  const [showSuccess, setShowSuccess] = useState(false)

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId)
    } else {
      newExpanded.add(sectionId)
    }
    setExpandedSections(newExpanded)
  }

  const handleSubmit = () => {
    setShowSuccess(true)
  }

  const handleEdit = (sectionId: string) => {
    // Navigate to appropriate edit page based on section
    const routes: Record<string, string> = {
      // 'subjective': '/initial-evaluation/subjective', // Disabled - kept for future use
      'objective': '/initial-evaluation/objective',
      'goals': '/initial-evaluation/objective/goals',
      'assessment': '/initial-evaluation/objective/assessment',
      'plan': '/initial-evaluation/objective/plan'
    }
    if (routes[sectionId]) {
      router.push(routes[sectionId])
    }
  }

  if (showSuccess) {
    return (
      <div className={styles.successContainer}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <Check size={48} aria-hidden="true" />
          </div>
          <h2 className={styles.successTitle}>Notes submitted successfully</h2>
          <div className={styles.successButtons}>
            <button
              className={styles.secondaryButton}
              onClick={() => router.push('/initial-evaluation/objective')}
            >
              Start New Note
            </button>
            <button
              className={styles.primaryButton}
              onClick={() => router.push('/')}
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    )
  }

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
        <h2 className={styles.title}>Review Your Notes</h2>
      </header>

      <main className={styles.content}>
        {sections.map((section) => {
          const isExpanded = expandedSections.has(section.id)
          const previewText = section.preview.length > 100 
            ? section.preview.substring(0, 100) + '...' 
            : section.preview

          return (
            <div key={section.id} className={styles.sectionCard}>
              <button
                className={styles.sectionHeader}
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
              >
                <div className={styles.headerLeft}>
                  <div className={styles.headerTop}>
                    <h3 className={styles.sectionName}>{section.name}</h3>
                    <Check className={styles.checkmark} size={20} aria-hidden="true" />
                  </div>
                  {!isExpanded && (
                    <p className={styles.previewText}>{previewText}</p>
                  )}
                </div>
                <ChevronDown 
                  className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ''}`}
                  size={20}
                  aria-hidden="true"
                />
              </button>

              {isExpanded && (
                <div className={styles.expandedContent}>
                  <p className={styles.fullText}>{section.fullText}</p>
                  <button
                    className={styles.editButton}
                    onClick={() => handleEdit(section.id)}
                  >
                    <Edit size={16} aria-hidden="true" />
                    Edit Section
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </main>

      <div className={styles.actionBar}>
        <button className={styles.saveDraftButton}>
          Save Draft
        </button>
        <button 
          className={styles.submitButton}
          onClick={handleSubmit}
        >
          Submit to PT Software
        </button>
      </div>
    </div>
  )
}

