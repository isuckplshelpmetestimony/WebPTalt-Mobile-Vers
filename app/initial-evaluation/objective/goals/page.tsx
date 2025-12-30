'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function GoalsPage() {
  const router = useRouter()
  const [goals, setGoals] = useState('')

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
          <h2 className={styles.title}>Goals</h2>
          <div className={styles.breadcrumb}>
            <span>Objective</span>
            <ChevronRight size={16} />
            <span>Goals</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.promptCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Treatment Goals</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.promptText}>
            Please dictate the patient's treatment goals. Include both short-term and long-term goals.
          </p>
          <div className={styles.exampleBox}>
            Example: "Short-term goal: Reduce pain to 3/10 within 2 weeks. Long-term goal: Return to work without restrictions within 6 weeks. Patient goal: Resume recreational activities including golf within 3 months."
          </div>
        </div>

        <textarea
          className={styles.transcriptArea}
          placeholder="Transcript will appear here..."
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          rows={8}
        />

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

