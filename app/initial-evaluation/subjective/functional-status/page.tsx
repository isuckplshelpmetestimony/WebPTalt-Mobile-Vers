'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Plus, X, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

interface FunctionalActivityRow {
  id: string
  activity: string
  status: string
  patientGoal: boolean
  level: string
}

export default function FunctionalStatusPage() {
  const router = useRouter()
  const [activities, setActivities] = useState<FunctionalActivityRow[]>([
    { id: '1', activity: '', status: '', patientGoal: false, level: '' }
  ])
  const [restrictions, setRestrictions] = useState('')
  const [lastDateWorked, setLastDateWorked] = useState('')
  const [comments, setComments] = useState('')

  const addActivity = () => {
    setActivities([...activities, {
      id: Date.now().toString(),
      activity: '',
      status: '',
      patientGoal: false,
      level: ''
    }])
  }

  const removeActivity = (id: string) => {
    if (activities.length > 1) {
      setActivities(activities.filter(row => row.id !== id))
    }
  }

  const updateActivity = (id: string, field: keyof FunctionalActivityRow, value: string | boolean) => {
    setActivities(activities.map(row =>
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
          <h2 className={styles.title}>Functional Status</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Functional Status</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.promptCard}>
          <label className={styles.label}>Functional Status Assessment</label>
          <p className={styles.promptText}>
            Document the patient's functional abilities across various activities. Include current status, whether it's a patient goal, and the level of function.
          </p>
          <div className={styles.exampleBox}>
            Example: Walking - Status: Independent, Patient Goal: Yes, Level: Community ambulation. Stairs - Status: Modified independent, Patient Goal: Yes, Level: 1-2 flights with rail.
          </div>
        </div>

        <div className={styles.tableContainer}>
          {activities.map((row) => (
            <div key={row.id} className={styles.tableRow}>
              {activities.length > 1 && (
                <button
                  className={styles.removeButton}
                  onClick={() => removeActivity(row.id)}
                  aria-label="Remove row"
                >
                  <X size={16} />
                </button>
              )}
              <div className={styles.tableCell}>
                <select
                  className={styles.select}
                  value={row.activity}
                  onChange={(e) => updateActivity(row.id, 'activity', e.target.value)}
                >
                  <option value="">Select activity...</option>
                  <option value="walking">Walking</option>
                  <option value="stairs">Stairs</option>
                  <option value="sitting">Sitting</option>
                  <option value="standing">Standing</option>
                  <option value="bathing">Bathing</option>
                  <option value="dressing">Dressing</option>
                  <option value="grooming">Grooming</option>
                  <option value="toileting">Toileting</option>
                  <option value="feeding">Feeding</option>
                  <option value="transfers">Transfers</option>
                  <option value="bed-mobility">Bed Mobility</option>
                  <option value="driving">Driving</option>
                  <option value="lifting">Lifting</option>
                  <option value="reaching">Reaching</option>
                  <option value="grasping">Grasping</option>
                </select>
              </div>
              <div className={styles.tableCell}>
                <select
                  className={styles.select}
                  value={row.status}
                  onChange={(e) => updateActivity(row.id, 'status', e.target.value)}
                >
                  <option value="">Select status...</option>
                  <option value="independent">Independent</option>
                  <option value="modified-independent">Modified Independent</option>
                  <option value="supervised">Supervised</option>
                  <option value="minimal-assist">Minimal Assist</option>
                  <option value="moderate-assist">Moderate Assist</option>
                  <option value="maximal-assist">Maximal Assist</option>
                  <option value="dependent">Dependent</option>
                  <option value="unable">Unable</option>
                </select>
              </div>
              <div className={styles.tableCell}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={row.patientGoal}
                    onChange={(e) => updateActivity(row.id, 'patientGoal', e.target.checked)}
                  />
                  <span className={styles.checkboxText}>Goal</span>
                </label>
              </div>
              <div className={styles.tableCell}>
                <select
                  className={styles.select}
                  value={row.level}
                  onChange={(e) => updateActivity(row.id, 'level', e.target.value)}
                >
                  <option value="">Select level...</option>
                  <option value="bed-level">Bed Level</option>
                  <option value="wheelchair">Wheelchair</option>
                  <option value="household-ambulation">Household Ambulation</option>
                  <option value="community-ambulation">Community Ambulation</option>
                  <option value="limited-distance">Limited Distance</option>
                  <option value="unlimited-distance">Unlimited Distance</option>
                  <option value="with-device">With Device</option>
                  <option value="without-device">Without Device</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <button className={styles.addButton} onClick={addActivity}>
          <Plus size={20} />
          Add Items
        </button>

        <div className={styles.additionalFields}>
          <div className={styles.formField}>
            <label className={styles.fieldLabel}>Restrictions</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Describe any functional restrictions"
              value={restrictions}
              onChange={(e) => setRestrictions(e.target.value)}
            />
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>Last Date Worked</label>
            <input
              type="date"
              className={styles.input}
              value={lastDateWorked}
              onChange={(e) => setLastDateWorked(e.target.value)}
            />
          </div>

          <div className={styles.formField}>
            <div className={styles.cardHeader}>
              <label className={styles.fieldLabel}>Comments</label>
              <button className={styles.micButton} aria-label="Start recording">
                <Mic size={20} />
              </button>
            </div>
            <p className={styles.promptText}>
              Please provide any additional comments about the patient's functional status.
            </p>
            <div className={styles.exampleBox}>
              Example: "Patient demonstrates good upper body strength but has difficulty with lower extremity activities. Balance concerns noted during standing activities. Endurance is limited to 10 minutes of continuous activity."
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

