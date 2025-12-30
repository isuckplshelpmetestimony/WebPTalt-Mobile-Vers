'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function FallsPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fallHistory: '',
    fallRisk: '',
    fallFrequency: '',
    fallDetails: '',
    interventions: ''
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
          <h2 className={styles.title}>Falls</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Falls</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            History of Falls <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="fallHistory"
                value="yes"
                checked={formData.fallHistory === 'yes'}
                onChange={(e) => handleChange('fallHistory', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="fallHistory"
                value="no"
                checked={formData.fallHistory === 'no'}
                onChange={(e) => handleChange('fallHistory', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {formData.fallHistory === 'yes' && (
          <>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Fall Frequency
              </label>
              <select
                className={styles.select}
                value={formData.fallFrequency}
                onChange={(e) => handleChange('fallFrequency', e.target.value)}
              >
                <option value="">Select frequency</option>
                <option value="once">Once</option>
                <option value="multiple">Multiple times</option>
                <option value="recurrent">Recurrent</option>
              </select>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Fall Details
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Describe fall circumstances"
                value={formData.fallDetails}
                onChange={(e) => handleChange('fallDetails', e.target.value)}
              />
            </div>
          </>
        )}

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Fall Risk Assessment <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="fallRisk"
                value="low"
                checked={formData.fallRisk === 'low'}
                onChange={(e) => handleChange('fallRisk', e.target.value)}
                className={styles.radio}
              />
              <span>Low</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="fallRisk"
                value="moderate"
                checked={formData.fallRisk === 'moderate'}
                onChange={(e) => handleChange('fallRisk', e.target.value)}
                className={styles.radio}
              />
              <span>Moderate</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="fallRisk"
                value="high"
                checked={formData.fallRisk === 'high'}
                onChange={(e) => handleChange('fallRisk', e.target.value)}
                className={styles.radio}
              />
              <span>High</span>
            </label>
          </div>
        </div>

        <div className={styles.promptCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Interventions & Recommendations</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.promptText}>
            Please document any fall prevention interventions or recommendations.
          </p>
          <div className={styles.exampleBox}>
            Example: "Patient educated on fall prevention strategies. Recommended home safety evaluation. Prescribed balance exercises. Referred to occupational therapy for home modifications."
          </div>
          <textarea
            className={styles.transcriptArea}
            placeholder="Transcript will appear here..."
            value={formData.interventions}
            onChange={(e) => handleChange('interventions', e.target.value)}
            rows={4}
          />
        </div>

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

