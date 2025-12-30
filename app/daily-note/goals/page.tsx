'use client'

import { useState } from 'react'
import { ArrowLeft, Mic } from 'lucide-react'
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
        <h2 className={styles.title}>Goals</h2>
        <span className={styles.progress}>3 of 5</span>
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
            Example: "Short-term goal: Reduce pain to 3/10 within 2 weeks. Long-term goal: Return to work without restrictions within 6 weeks."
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
          className={styles.continueButton}
          onClick={() => router.push('/daily-note/assessment')}
        >
          Continue to Assessment
        </button>
      </main>
    </div>
  )
}

