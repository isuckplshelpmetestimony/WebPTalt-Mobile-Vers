'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const assessmentSections = [
  {
    id: 'problem-list',
    label: 'Problem List',
    prompt: 'Dictate the patient\'s current problems and diagnoses (ICD-10 codes if applicable).',
    example: 'Example: "Primary diagnosis: Lumbar strain (M54.5). Secondary: Right hip bursitis (M70.60). Patient also presents with decreased core stability."'
  },
  {
    id: 'comments',
    label: 'Comments',
    prompt: 'Add any additional assessment comments.',
    example: 'Example: "Patient demonstrates good compliance with home exercise program. Reports improvement in sleep quality since last visit."'
  },
  {
    id: 'progress',
    label: 'Progress to Reach Goals',
    prompt: 'Describe the patient\'s progress toward their treatment goals.',
    example: 'Example: "Patient has made significant progress toward short-term goal. Pain has decreased from 6/10 to 4/10. Range of motion has improved by 15 degrees."'
  },
  {
    id: 'overall',
    label: 'Overall Assessment',
    prompt: 'Provide your overall assessment summary.',
    example: 'Example: "Patient is responding well to treatment. Functional improvements noted in ADLs. Prognosis is good for continued progress."'
  }
]

export default function AssessmentPage() {
  const router = useRouter()
  const [content, setContent] = useState<Record<string, string>>({})

  const handleContentChange = (sectionId: string, value: string) => {
    setContent(prev => ({
      ...prev,
      [sectionId]: value
    }))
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
        <div className={styles.headerContent}>
          <h2 className={styles.title}>Assessment</h2>
          <div className={styles.breadcrumb}>
            <span>Objective</span>
            <ChevronRight size={16} />
            <span>Assessment</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        {assessmentSections.map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
              <button className={styles.micButton} aria-label="Start recording">
                <Mic size={20} />
              </button>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
            <textarea
              className={styles.transcriptArea}
              placeholder="Transcript will appear here..."
              value={content[section.id] || ''}
              onChange={(e) => handleContentChange(section.id, e.target.value)}
              rows={4}
            />
          </div>
        ))}

        <button 
          className={styles.saveButton}
          onClick={() => router.push('/initial-evaluation/objective')}
        >
          Save & Continue
        </button>
      </main>
    </div>
  )
}

