'use client'

import { useState } from 'react'
import { ArrowLeft, Mic } from 'lucide-react'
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
  },
  {
    id: 'impression-plan',
    label: 'Impression/Plan',
    prompt: 'Dictate your treatment plan and prognosis.',
    example: 'Example: "Continue with current treatment protocol. Progress to more challenging exercises next session. Prognosis: Patient should reach long-term goals within 6-8 weeks."'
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
        <h2 className={styles.title}>Assessment</h2>
        <span className={styles.progress}>4 of 5</span>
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
          className={styles.continueButton}
          onClick={() => router.push('/daily-note/plan')}
        >
          Continue to Plan
        </button>
      </main>
    </div>
  )
}

