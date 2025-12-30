'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function PlanPage() {
  const router = useRouter()
  const [reEvalChecked, setReEvalChecked] = useState(false)
  const [treatmentFrequency, setTreatmentFrequency] = useState('')
  const [otherRecommendations, setOtherRecommendations] = useState('')
  const [treatmentPlan, setTreatmentPlan] = useState('')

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
          <h2 className={styles.title}>Plan</h2>
          <div className={styles.breadcrumb}>
            <span>Objective</span>
            <ChevronRight size={16} />
            <span>Plan</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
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

        <div className={styles.promptCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Other Recommendations</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.promptText}>
            Please provide any additional recommendations for the patient.
          </p>
          <div className={styles.exampleBox}>
            Example: "Recommend patient continue with home exercise program. Suggest ergonomic evaluation at workplace. Consider referral to nutritionist for weight management."
          </div>
          <textarea
            className={styles.transcriptArea}
            placeholder="Transcript will appear here..."
            value={otherRecommendations}
            onChange={(e) => setOtherRecommendations(e.target.value)}
            rows={4}
          />
        </div>

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>Treatment Frequency</label>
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
        </div>

        <div className={styles.promptCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Treatment Plan</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.promptText}>
            Dictate the detailed treatment plan for the patient.
          </p>
          <div className={styles.exampleBox}>
            Example: "Continue with manual therapy to right SI joint 2x/week. Progress to advanced core strengthening exercises. Patient education on proper lifting techniques."
          </div>
          <textarea
            className={styles.transcriptArea}
            placeholder="Transcript will appear here..."
            value={treatmentPlan}
            onChange={(e) => setTreatmentPlan(e.target.value)}
            rows={6}
          />
        </div>

        <button 
          className={styles.submitButton}
          onClick={() => router.push('/initial-evaluation/review')}
        >
          Review & Submit
        </button>
      </main>
    </div>
  )
}

