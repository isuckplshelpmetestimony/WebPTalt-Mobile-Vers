'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function SocialDriversPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    housing: '',
    transportation: '',
    foodSecurity: '',
    financial: '',
    socialSupport: '',
    additionalComments: ''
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
          <h2 className={styles.title}>Social Drivers of Health</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Social Drivers of Health</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Housing Stability <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="housing"
                value="stable"
                checked={formData.housing === 'stable'}
                onChange={(e) => handleChange('housing', e.target.value)}
                className={styles.radio}
              />
              <span>Stable</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="housing"
                value="unstable"
                checked={formData.housing === 'unstable'}
                onChange={(e) => handleChange('housing', e.target.value)}
                className={styles.radio}
              />
              <span>Unstable</span>
            </label>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Transportation Access
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="transportation"
                value="yes"
                checked={formData.transportation === 'yes'}
                onChange={(e) => handleChange('transportation', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="transportation"
                value="no"
                checked={formData.transportation === 'no'}
                onChange={(e) => handleChange('transportation', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Food Security
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="foodSecurity"
                value="secure"
                checked={formData.foodSecurity === 'secure'}
                onChange={(e) => handleChange('foodSecurity', e.target.value)}
                className={styles.radio}
              />
              <span>Secure</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="foodSecurity"
                value="insecure"
                checked={formData.foodSecurity === 'insecure'}
                onChange={(e) => handleChange('foodSecurity', e.target.value)}
                className={styles.radio}
              />
              <span>Insecure</span>
            </label>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Financial Concerns
          </label>
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={formData.financial === 'medication'}
                onChange={(e) => handleChange('financial', e.target.checked ? 'medication' : '')}
              />
              <span>Difficulty affording medications</span>
            </label>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={formData.financial === 'treatment'}
                onChange={(e) => handleChange('financial', e.target.checked ? 'treatment' : '')}
              />
              <span>Difficulty affording treatment</span>
            </label>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Social Support
          </label>
          <input
            type="text"
            className={styles.input}
            placeholder="Describe social support network"
            value={formData.socialSupport}
            onChange={(e) => handleChange('socialSupport', e.target.value)}
          />
        </div>

        <div className={styles.promptCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Additional Comments</label>
            <button className={styles.micButton} aria-label="Start recording">
              <Mic size={20} />
            </button>
          </div>
          <p className={styles.promptText}>
            Please provide any additional information about social drivers of health affecting this patient.
          </p>
          <div className={styles.exampleBox}>
            Example: "Patient lives alone and has limited family support. Reports difficulty with transportation to appointments. Referred to social services for assistance."
          </div>
          <textarea
            className={styles.transcriptArea}
            placeholder="Transcript will appear here..."
            value={formData.additionalComments}
            onChange={(e) => handleChange('additionalComments', e.target.value)}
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

