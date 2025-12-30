'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function DiabetesPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    diabetesStatus: '',
    type: '',
    diagnosisDate: '',
    management: '',
    complications: '',
    medications: '',
    monitoring: '',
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
          <h2 className={styles.title}>Diabetes</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Diabetes</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Diabetes Status <span className={styles.required}>*</span>
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="diabetesStatus"
                value="yes"
                checked={formData.diabetesStatus === 'yes'}
                onChange={(e) => handleChange('diabetesStatus', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="diabetesStatus"
                value="no"
                checked={formData.diabetesStatus === 'no'}
                onChange={(e) => handleChange('diabetesStatus', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="diabetesStatus"
                value="prediabetes"
                checked={formData.diabetesStatus === 'prediabetes'}
                onChange={(e) => handleChange('diabetesStatus', e.target.value)}
                className={styles.radio}
              />
              <span>Prediabetes</span>
            </label>
          </div>
        </div>

        {formData.diabetesStatus === 'yes' && (
          <>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Type of Diabetes
              </label>
              <select
                className={styles.select}
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value)}
              >
                <option value="">Select type...</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
                <option value="gestational">Gestational</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Date of Diagnosis
              </label>
              <input
                type="date"
                className={styles.input}
                value={formData.diagnosisDate}
                onChange={(e) => handleChange('diagnosisDate', e.target.value)}
              />
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Management Approach
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.management.includes('diet')}
                    onChange={(e) => {
                      const management = formData.management.split(',').filter(m => m !== 'diet')
                      if (e.target.checked) management.push('diet')
                      handleChange('management', management.join(','))
                    }}
                  />
                  <span>Diet modification</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.management.includes('oral')}
                    onChange={(e) => {
                      const management = formData.management.split(',').filter(m => m !== 'oral')
                      if (e.target.checked) management.push('oral')
                      handleChange('management', management.join(','))
                    }}
                  />
                  <span>Oral medications</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.management.includes('insulin')}
                    onChange={(e) => {
                      const management = formData.management.split(',').filter(m => m !== 'insulin')
                      if (e.target.checked) management.push('insulin')
                      handleChange('management', management.join(','))
                    }}
                  />
                  <span>Insulin</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.management.includes('exercise')}
                    onChange={(e) => {
                      const management = formData.management.split(',').filter(m => m !== 'exercise')
                      if (e.target.checked) management.push('exercise')
                      handleChange('management', management.join(','))
                    }}
                  />
                  <span>Exercise</span>
                </label>
              </div>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Complications
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.complications.includes('neuropathy')}
                    onChange={(e) => {
                      const complications = formData.complications.split(',').filter(c => c !== 'neuropathy')
                      if (e.target.checked) complications.push('neuropathy')
                      handleChange('complications', complications.join(','))
                    }}
                  />
                  <span>Neuropathy</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.complications.includes('retinopathy')}
                    onChange={(e) => {
                      const complications = formData.complications.split(',').filter(c => c !== 'retinopathy')
                      if (e.target.checked) complications.push('retinopathy')
                      handleChange('complications', complications.join(','))
                    }}
                  />
                  <span>Retinopathy</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.complications.includes('nephropathy')}
                    onChange={(e) => {
                      const complications = formData.complications.split(',').filter(c => c !== 'nephropathy')
                      if (e.target.checked) complications.push('nephropathy')
                      handleChange('complications', complications.join(','))
                    }}
                  />
                  <span>Nephropathy</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.complications.includes('none')}
                    onChange={(e) => {
                      const complications = formData.complications.split(',').filter(c => c !== 'none')
                      if (e.target.checked) complications.push('none')
                      handleChange('complications', complications.join(','))
                    }}
                  />
                  <span>None</span>
                </label>
              </div>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Current Medications
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="List diabetes medications"
                value={formData.medications}
                onChange={(e) => handleChange('medications', e.target.value)}
              />
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Blood Glucose Monitoring
              </label>
              <div className={styles.radioGroup}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="monitoring"
                    value="daily"
                    checked={formData.monitoring === 'daily'}
                    onChange={(e) => handleChange('monitoring', e.target.value)}
                    className={styles.radio}
                  />
                  <span>Daily</span>
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="monitoring"
                    value="weekly"
                    checked={formData.monitoring === 'weekly'}
                    onChange={(e) => handleChange('monitoring', e.target.value)}
                    className={styles.radio}
                  />
                  <span>Weekly</span>
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="monitoring"
                    value="as-needed"
                    checked={formData.monitoring === 'as-needed'}
                    onChange={(e) => handleChange('monitoring', e.target.value)}
                    className={styles.radio}
                  />
                  <span>As needed</span>
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="monitoring"
                    value="none"
                    checked={formData.monitoring === 'none'}
                    onChange={(e) => handleChange('monitoring', e.target.value)}
                    className={styles.radio}
                  />
                  <span>None</span>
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
                Please document diabetes status, management, and any related concerns or precautions for physical therapy.
              </p>
              <div className={styles.exampleBox}>
                Example: "Patient has Type 2 diabetes diagnosed in 2018, well-managed with metformin. Last HbA1c was 6.8%. No complications reported. Patient monitors blood glucose weekly. Precaution: Monitor for signs of hypoglycemia during exercise. No contraindications to physical therapy."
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

