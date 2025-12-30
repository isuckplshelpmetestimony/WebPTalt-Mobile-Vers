'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Plus, X, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

interface PainAreaRow {
  id: string
  area: string
  current: string
  best: string
  worst: string
}

interface PainDescriptionRow {
  id: string
  area: string
  activityTime: string
  symptoms: string
  description: string
}

export default function PainHistoryPage() {
  const router = useRouter()
  const [painAreas, setPainAreas] = useState<PainAreaRow[]>([
    { id: '1', area: '', current: '', best: '', worst: '' }
  ])
  const [painDescriptions, setPainDescriptions] = useState<PainDescriptionRow[]>([
    { id: '1', area: '', activityTime: '', symptoms: '', description: '' }
  ])
  const [comments, setComments] = useState('')

  const addPainArea = () => {
    setPainAreas([...painAreas, {
      id: Date.now().toString(),
      area: '',
      current: '',
      best: '',
      worst: ''
    }])
  }

  const removePainArea = (id: string) => {
    if (painAreas.length > 1) {
      setPainAreas(painAreas.filter(row => row.id !== id))
    }
  }

  const updatePainArea = (id: string, field: keyof PainAreaRow, value: string) => {
    setPainAreas(painAreas.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ))
  }

  const addPainDescription = () => {
    setPainDescriptions([...painDescriptions, {
      id: Date.now().toString(),
      area: '',
      activityTime: '',
      symptoms: '',
      description: ''
    }])
  }

  const removePainDescription = (id: string) => {
    if (painDescriptions.length > 1) {
      setPainDescriptions(painDescriptions.filter(row => row.id !== id))
    }
  }

  const updatePainDescription = (id: string, field: keyof PainDescriptionRow, value: string) => {
    setPainDescriptions(painDescriptions.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ))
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
          <h2 className={styles.title}>Pain History</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Pain History</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        {/* Pain Area Section */}
        <div className={styles.section}>
          <div className={styles.promptCard}>
            <label className={styles.label}>Pain Area</label>
            <p className={styles.promptText}>
              Document pain levels across different body areas. Record current, best, and worst pain levels using a 0-10 scale.
            </p>
            <div className={styles.exampleBox}>
              Example: Lower back - Current: 6/10, Best: 3/10, Worst: 8/10. Right shoulder - Current: 4/10, Best: 2/10, Worst: 7/10.
            </div>
          </div>

          <div className={styles.tableContainer}>
            {painAreas.map((row, index) => (
              <div key={row.id} className={styles.tableRow}>
                {painAreas.length > 1 && (
                  <button
                    className={styles.removeButton}
                    onClick={() => removePainArea(row.id)}
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                )}
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.area}
                    onChange={(e) => updatePainArea(row.id, 'area', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="head">Head</option>
                    <option value="neck">Neck</option>
                    <option value="upper-back">Upper Back</option>
                    <option value="lower-back">Lower Back</option>
                    <option value="left-shoulder">Left Shoulder</option>
                    <option value="right-shoulder">Right Shoulder</option>
                    <option value="left-arm">Left Arm</option>
                    <option value="right-arm">Right Arm</option>
                    <option value="left-hip">Left Hip</option>
                    <option value="right-hip">Right Hip</option>
                    <option value="left-knee">Left Knee</option>
                    <option value="right-knee">Right Knee</option>
                    <option value="left-ankle">Left Ankle</option>
                    <option value="right-ankle">Right Ankle</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g., 4/10"
                    value={row.current}
                    onChange={(e) => updatePainArea(row.id, 'current', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g., 2/10"
                    value={row.best}
                    onChange={(e) => updatePainArea(row.id, 'best', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g., 8/10"
                    value={row.worst}
                    onChange={(e) => updatePainArea(row.id, 'worst', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addButton} onClick={addPainArea}>
            <Plus size={20} />
            Add Items
          </button>
        </div>

        {/* Pain Description Section */}
        <div className={styles.section}>
          <div className={styles.promptCard}>
            <label className={styles.label}>Pain Description</label>
            <p className={styles.promptText}>
              Describe pain characteristics, triggers, and patterns. Include information about activities or times when pain occurs, symptoms, and detailed descriptions.
            </p>
            <div className={styles.exampleBox}>
              Example: Lower back pain worsens with prolonged sitting. Sharp pain radiates to right leg. Pain is worse in morning, improves with movement. Associated with numbness in right foot.
            </div>
          </div>

          <div className={styles.tableContainer}>
            {painDescriptions.map((row) => (
              <div key={row.id} className={styles.tableRow}>
                {painDescriptions.length > 1 && (
                  <button
                    className={styles.removeButton}
                    onClick={() => removePainDescription(row.id)}
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                )}
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.area}
                    onChange={(e) => updatePainDescription(row.id, 'area', e.target.value)}
                  >
                    <option value="">Select area...</option>
                    <option value="head">Head</option>
                    <option value="neck">Neck</option>
                    <option value="upper-back">Upper Back</option>
                    <option value="lower-back">Lower Back</option>
                    <option value="left-shoulder">Left Shoulder</option>
                    <option value="right-shoulder">Right Shoulder</option>
                    <option value="left-hip">Left Hip</option>
                    <option value="right-hip">Right Hip</option>
                    <option value="left-knee">Left Knee</option>
                    <option value="right-knee">Right Knee</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.activityTime}
                    onChange={(e) => updatePainDescription(row.id, 'activityTime', e.target.value)}
                  >
                    <option value="">Select activity/time...</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                    <option value="night">Night</option>
                    <option value="sitting">Sitting</option>
                    <option value="standing">Standing</option>
                    <option value="walking">Walking</option>
                    <option value="lifting">Lifting</option>
                    <option value="bending">Bending</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.symptoms}
                    onChange={(e) => updatePainDescription(row.id, 'symptoms', e.target.value)}
                  >
                    <option value="">Select symptoms...</option>
                    <option value="sharp">Sharp</option>
                    <option value="dull">Dull</option>
                    <option value="aching">Aching</option>
                    <option value="burning">Burning</option>
                    <option value="tingling">Tingling</option>
                    <option value="numbness">Numbness</option>
                    <option value="radiating">Radiating</option>
                    <option value="stabbing">Stabbing</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Description"
                    value={row.description}
                    onChange={(e) => updatePainDescription(row.id, 'description', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addButton} onClick={addPainDescription}>
            <Plus size={20} />
            Add Items
          </button>

          <div className={styles.commentsSection}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>Comments</label>
              <button className={styles.micButton} aria-label="Start recording">
                <Mic size={20} />
              </button>
            </div>
            <textarea
              className={styles.commentsArea}
              placeholder="Transcript will appear here..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={6}
            />
          </div>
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

