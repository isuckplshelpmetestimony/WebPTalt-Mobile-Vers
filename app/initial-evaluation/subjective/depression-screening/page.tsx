'use client'

import { useState } from 'react'
import { ArrowLeft, Mic, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { getSectionNavigation } from '../sections'
import styles from './page.module.css'

export default function DepressionScreeningPage() {
  const router = useRouter()
  const [transcript, setTranscript] = useState('')
  const { current, total, prev, next } = getSectionNavigation('depression-screening')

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
        <h2 className={styles.title}>Depression Screening</h2>
        <span className={styles.progress}>{current} of {total}</span>
      </header>

      <main className={styles.content}>
        <section className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Depression Screening</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.prompt}>
            Please complete the depression screening assessment and document the results. Include screening tool used, scores, and any relevant observations.
          </p>
          <div className={styles.exampleBox}>
            Example: "Patient completed PHQ-9 screening. Score: 12/27 indicating moderate depression. Reports feeling down for past 2 weeks, difficulty sleeping, decreased energy. No suicidal ideation. Referred to primary care for follow-up."
          </div>
          <textarea
            className={styles.textarea}
            placeholder="Transcript will appear here..."
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            rows={6}
          />
        </section>

        <div className={styles.navigationButtons}>
          {prev && (
            <button 
              className={styles.prevButton}
              onClick={() => router.push(prev.route)}
            >
              <ArrowLeft size={20} />
              {prev.name}
            </button>
          )}
          {next && (
            <button 
              className={styles.nextButton}
              onClick={() => router.push(next.route)}
            >
              Continue to {next.name}
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
