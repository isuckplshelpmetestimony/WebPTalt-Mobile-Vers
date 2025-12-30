'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function ElderMaltreatmentPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    screeningCompleted: '',
    concerns: '',
    documentation: ''
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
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
          <h2 className={styles.title}>Elder Maltreatment</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Elder Maltreatment</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Screening Completed <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="screeningCompleted"
                value="yes"
                checked={formData.screeningCompleted === 'yes'}
                onChange={(e) => handleChange('screeningCompleted', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="screeningCompleted"
                value="no"
                checked={formData.screeningCompleted === 'no'}
                onChange={(e) => handleChange('screeningCompleted', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {formData.screeningCompleted === 'yes' && (
          <>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Concerns Identified
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('physical')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'physical')
                      if (e.target.checked) concerns.push('physical')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Physical abuse</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('emotional')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'emotional')
                      if (e.target.checked) concerns.push('emotional')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Emotional abuse</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('neglect')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'neglect')
                      if (e.target.checked) concerns.push('neglect')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Neglect</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('financial')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'financial')
                      if (e.target.checked) concerns.push('financial')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Financial exploitation</span>
                </label>
              </div>
            </div>

            <div className={styles.promptCard}>
              <div className={styles.cardHeader}>
                <label className={styles.label}>Documentation</label>
                <button className={styles.micButton} aria-label="Start recording">
                  <Mic size={20} />
                </button>
              </div>
              <p className={styles.promptText}>
                Please document findings, observations, and any actions taken regarding elder maltreatment screening.
              </p>
              <div className={styles.exampleBox}>
                Example: "No signs of abuse or neglect observed. Patient appears well-cared for. Family support system appears adequate. No concerns identified at this time."
              </div>
              <textarea
                className={styles.transcriptArea}
                placeholder="Transcript will appear here..."
                value={formData.documentation}
                onChange={(e) => handleChange('documentation', e.target.value)}
                rows={4}
              />
            </div>
          </>
        )}

        <button 
          className={styles.saveButton}
          onClick={() => router.push('/initial-evaluation/subjective')}
        >
          Save & Continue
        </button>
      </main>
    </div>
  )
}

