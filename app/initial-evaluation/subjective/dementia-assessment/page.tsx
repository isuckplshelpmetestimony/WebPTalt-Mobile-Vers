'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function DementiaAssessmentPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    cognitiveAssessment: '',
    screeningCompleted: '',
    score: '',
    concerns: '',
    supportNeeds: '',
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
          <h2 className={styles.title}>Dementia Assessment & Support</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Dementia Assessment & Support</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formField}>
          <label className={styles.fieldLabel}>
            Cognitive Assessment Completed
          </label>
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="cognitiveAssessment"
                value="yes"
                checked={formData.cognitiveAssessment === 'yes'}
                onChange={(e) => handleChange('cognitiveAssessment', e.target.value)}
                className={styles.radio}
              />
              <span>Yes</span>
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="cognitiveAssessment"
                value="no"
                checked={formData.cognitiveAssessment === 'no'}
                onChange={(e) => handleChange('cognitiveAssessment', e.target.value)}
                className={styles.radio}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {formData.cognitiveAssessment === 'yes' && (
          <>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Screening Tool Used
              </label>
              <select
                className={styles.select}
                value={formData.screeningCompleted}
                onChange={(e) => handleChange('screeningCompleted', e.target.value)}
              >
                <option value="">Select screening tool...</option>
                <option value="mmse">MMSE (Mini-Mental State Examination)</option>
                <option value="moca">MoCA (Montreal Cognitive Assessment)</option>
                <option value="slums">SLUMS (Saint Louis University Mental Status)</option>
                <option value="clock-draw">Clock Drawing Test</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Screening Score
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Enter screening score"
                value={formData.score}
                onChange={(e) => handleChange('score', e.target.value)}
              />
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Cognitive Concerns
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('memory')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'memory')
                      if (e.target.checked) concerns.push('memory')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Memory loss</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('orientation')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'orientation')
                      if (e.target.checked) concerns.push('orientation')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Disorientation</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('judgment')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'judgment')
                      if (e.target.checked) concerns.push('judgment')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Impaired judgment</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.concerns.includes('language')}
                    onChange={(e) => {
                      const concerns = formData.concerns.split(',').filter(c => c !== 'language')
                      if (e.target.checked) concerns.push('language')
                      handleChange('concerns', concerns.join(','))
                    }}
                  />
                  <span>Language difficulties</span>
                </label>
              </div>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>
                Support Needs
              </label>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.supportNeeds.includes('caregiver')}
                    onChange={(e) => {
                      const needs = formData.supportNeeds.split(',').filter(n => n !== 'caregiver')
                      if (e.target.checked) needs.push('caregiver')
                      handleChange('supportNeeds', needs.join(','))
                    }}
                  />
                  <span>Caregiver support</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.supportNeeds.includes('safety')}
                    onChange={(e) => {
                      const needs = formData.supportNeeds.split(',').filter(n => n !== 'safety')
                      if (e.target.checked) needs.push('safety')
                      handleChange('supportNeeds', needs.join(','))
                    }}
                  />
                  <span>Safety monitoring</span>
                </label>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.supportNeeds.includes('referral')}
                    onChange={(e) => {
                      const needs = formData.supportNeeds.split(',').filter(n => n !== 'referral')
                      if (e.target.checked) needs.push('referral')
                      handleChange('supportNeeds', needs.join(','))
                    }}
                  />
                  <span>Referral to specialist</span>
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
                Please document findings, observations, and any actions taken regarding dementia assessment and support needs.
              </p>
              <div className={styles.exampleBox}>
                Example: "Patient scored 24/30 on MMSE, indicating mild cognitive impairment. Family reports increasing forgetfulness over past 6 months. Patient requires caregiver support for medication management. Referred to neurology for further evaluation."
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

