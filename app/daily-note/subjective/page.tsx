'use client'

import { ArrowLeft, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function SubjectivePage() {
  const router = useRouter()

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
        <h2 className={styles.title}>Subjective</h2>
        <span className={styles.progress}>1 of 5</span>
      </header>

      <main className={styles.content}>
        {/* Chief Complaint */}
        <section className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Chief Complaint</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.prompt}>
            Please dictate the patient's chief complaint. Describe their current condition, pain history, functional status, medical history, and previous surgeries.
          </p>
          <div className={styles.exampleBox}>
            Example: "Patient reports lower back pain that started 2 weeks ago after lifting a heavy box. Pain is 6/10, worse with bending, better with rest."
          </div>
          <textarea
            className={styles.textarea}
            placeholder="Transcript will appear here..."
            rows={4}
          />
        </section>

        {/* Onset Date */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Onset Date</label>
          <p className={styles.prompt}>
            Please specify when the condition or injury first occurred.
          </p>
          <input
            type="date"
            className={styles.input}
            placeholder="Select date"
          />
        </section>

        {/* Type of Injury */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Type of Injury</label>
          <p className={styles.prompt}>
            Please select the type of injury or condition.
          </p>
          <select className={styles.select}>
            <option value="">Select type of injury</option>
            <option value="acute">Acute</option>
            <option value="chronic">Chronic</option>
            <option value="subacute">Subacute</option>
          </select>
        </section>

        {/* Specific Injury */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Specific Injury</label>
          <p className={styles.prompt}>
            Please specify the exact injury or condition.
          </p>
          <select className={styles.select}>
            <option value="">Select specific injury</option>
            <option value="sprain">Sprain</option>
            <option value="strain">Strain</option>
            <option value="fracture">Fracture</option>
            <option value="tendinitis">Tendinitis</option>
          </select>
        </section>

        {/* Surgery Date */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Surgery Date</label>
          <p className={styles.prompt}>
            If applicable, please specify the date of any related surgery.
          </p>
          <input
            type="date"
            className={styles.input}
            placeholder="Select date"
          />
        </section>

        {/* Surgery Type */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Surgery Type</label>
          <p className={styles.prompt}>
            If applicable, please describe the type of surgery performed.
          </p>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter surgery type"
          />
        </section>

        {/* Occupation */}
        <section className={styles.sectionCard}>
          <label className={styles.label}>Occupation</label>
          <p className={styles.prompt}>
            Please specify the patient's occupation or work-related activities.
          </p>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter occupation"
          />
        </section>

        {/* Treatments Related To Condition */}
        <section className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Treatments Related To Condition</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.prompt}>
            Please describe any previous treatments, therapies, or interventions related to this condition.
          </p>
          <textarea
            className={styles.textarea}
            placeholder="Transcript will appear here..."
            rows={4}
          />
        </section>

        <button 
          className={styles.nextButton}
          onClick={() => router.push('/daily-note/objective')}
        >
          Next Section
        </button>
      </main>
    </div>
  )
}


