'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function UrinaryIncontinencePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    present: '',
    type: '',
    frequency: '',
    impact: '',
    management: ''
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
          <h2 className={styles.title}>Urinary Incontinence</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Urinary Incontinence</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Urinary Incontinence Present <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="present"
                value="yes"
                checked={formData.present === 'yes'}
                onChange={(e) => handleChange('present', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="present"
                value="no"
                checked={formData.present === 'no'}
                onChange={(e) => handleChange('present', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {formData.present === 'yes' && (
          <>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Type of Incontinence
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.type.includes('stress')}
                    onChange={(e) => {
                      const types = formData.type.split(',').filter(t => t !== 'stress')
                      if (e.target.checked) types.push('stress')
                      handleChange('type', types.join(','))
                    }}
                  />
                  <span>Stress</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.type.includes('urge')}
                    onChange={(e) => {
                      const types = formData.type.split(',').filter(t => t !== 'urge')
                      if (e.target.checked) types.push('urge')
                      handleChange('type', types.join(','))
                    }}
                  />
                  <span>Urge</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.type.includes('overflow')}
                    onChange={(e) => {
                      const types = formData.type.split(',').filter(t => t !== 'overflow')
                      if (e.target.checked) types.push('overflow')
                      handleChange('type', types.join(','))
                    }}
                  />
                  <span>Overflow</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.type.includes('functional')}
                    onChange={(e) => {
                      const types = formData.type.split(',').filter(t => t !== 'functional')
                      if (e.target.checked) types.push('functional')
                      handleChange('type', types.join(','))
                    }}
                  />
                  <span>Functional</span>
                </label>
              </div>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Frequency
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Describe frequency of episodes"
                value={formData.frequency}
                onChange={(e) => handleChange('frequency', e.target.value)}
              />
            </div>

            <div className={styles.promptCard}>
              <div className={styles.cardHeader}>
                <label className={styles.label}>Impact on Daily Life</label>
                <button className={styles.micButton} aria-label="Start recording">
                  <Mic size={20} />
                </button>
              </div>
              <p className={styles.promptText}>
                Please describe how urinary incontinence impacts the patient's daily activities and quality of life.
              </p>
              <div className={styles.exampleBox}>
                Example: "Patient reports avoiding social activities due to fear of accidents. Limits fluid intake during outings. Uses protective pads daily."
              </div>
              <textarea
                className={styles.transcriptArea}
                placeholder="Transcript will appear here..."
                value={formData.impact}
                onChange={(e) => handleChange('impact', e.target.value)}
                rows={4}
              />
            </div>

            <div className={styles.promptCard}>
              <div className={styles.cardHeader}>
                <label className={styles.label}>Current Management</label>
                <button className={styles.micButton} aria-label="Start recording">
                  <Mic size={20} />
                </button>
              </div>
              <p className={styles.promptText}>
                Please document current management strategies, treatments, or interventions.
              </p>
              <textarea
                className={styles.transcriptArea}
                placeholder="Transcript will appear here..."
                value={formData.management}
                onChange={(e) => handleChange('management', e.target.value)}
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

