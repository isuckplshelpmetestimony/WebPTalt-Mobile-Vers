'use client'

import { useState } from 'react'
import { ArrowLeft, Mic, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { getSectionNavigation } from '../sections'
import styles from './page.module.css'

export default function CurrentConditionPage() {
  const router = useRouter()
  const [transcript, setTranscript] = useState('')
  const { current, total, next } = getSectionNavigation('current-condition')

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button 
          className={styles.backButton}
          onClick={() => router.push('/initial-evaluation/subjective')}
          aria-label="Go back"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className={styles.title}>Current Condition</h2>
        <span className={styles.progress}>{current} of {total}</span>
      </header>

      <main className={styles.content}>
        <section className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Current Condition</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.prompt}>
            Please dictate the patient's current condition and presenting symptoms. Describe their pain history, functional status, medical history, and previous surgeries.
          </p>
          <div className={styles.exampleBox}>
            Example: "Patient reports lower back pain that started 2 weeks ago after lifting a heavy box. Pain is 6/10, worse with bending, better with rest. No previous surgeries. Works as a construction worker."
          </div>
          <textarea
            className={styles.textarea}
            placeholder="Transcript will appear here..."
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            rows={6}
          />
        </section>

        {next && (
          <button 
            className={styles.nextButton}
            onClick={() => router.push(next.route)}
          >
            Continue to {next.name}
            <ChevronRight size={20} />
          </button>
        )}
      </main>
    </div>
  )
}
