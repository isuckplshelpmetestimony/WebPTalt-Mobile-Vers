'use client'

import { useState } from 'react'
import { ArrowLeft, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const planSections = [
  {
    id: 'other-recommendations',
    label: 'Other Recommendations',
    prompt: 'Please provide any additional recommendations for the patient.',
    example: 'Example: "Recommend patient continue with home exercise program. Suggest ergonomic evaluation at workplace. Consider referral to nutritionist for weight management."'
  },
  {
    id: 'treatment-frequency',
    label: 'Treatment Frequency',
    prompt: 'Please select the recommended treatment frequency.',
    hasDropdown: true
  },
  {
    id: 'overall-assessment',
    label: 'Overall Assessment',
    prompt: 'Provide your overall assessment and summary.',
    example: 'Example: "Patient is progressing well with current treatment plan. Functional improvements noted. Continue with current protocol."'
  },
  {
    id: 'treatment-plan',
    label: 'Treatment Plan',
    prompt: 'Dictate the detailed treatment plan for the patient.',
    example: 'Example: "Continue with manual therapy to right SI joint 2x/week. Progress to advanced core strengthening exercises. Patient education on proper lifting techniques."'
  }
]

export default function PlanPage() {
  const router = useRouter()
  const [content, setContent] = useState<Record<string, string>>({})
  const [treatmentFrequency, setTreatmentFrequency] = useState('')
  const [reEvalChecked, setReEvalChecked] = useState(false)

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
        <h2 className={styles.title}>Plan</h2>
        <span className={styles.progress}>5 of 5</span>
      </header>

      <main className={styles.content}>
        {planSections.map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
              {!section.hasDropdown && (
                <button className={styles.micButton} aria-label="Start recording">
                  <Mic size={20} />
                </button>
              )}
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              {section.example && (
                <div className={styles.exampleBox}>
                  {section.example}
                </div>
              )}
            </div>
            
            {section.hasDropdown ? (
              <select
                className={styles.select}
                value={treatmentFrequency}
                onChange={(e) => setTreatmentFrequency(e.target.value)}
              >
                <option value="">Select treatment frequency</option>
                <option value="1x-week">1x per week</option>
                <option value="2x-week">2x per week</option>
                <option value="3x-week">3x per week</option>
                <option value="daily">Daily</option>
                <option value="as-needed">As needed</option>
              </select>
            ) : (
              <textarea
                className={styles.transcriptArea}
                placeholder="Transcript will appear here..."
                value={content[section.id] || ''}
                onChange={(e) => handleContentChange(section.id, e.target.value)}
                rows={4}
              />
            )}
          </div>
        ))}

        <div className={styles.checkboxContainer}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={reEvalChecked}
              onChange={(e) => setReEvalChecked(e.target.checked)}
            />
            <span className={styles.checkboxText}>Re-eval and PT</span>
          </label>
        </div>

        <button 
          className={styles.submitButton}
          onClick={() => router.push('/')}
        >
          Review & Submit
        </button>
      </main>
    </div>
  )
}

