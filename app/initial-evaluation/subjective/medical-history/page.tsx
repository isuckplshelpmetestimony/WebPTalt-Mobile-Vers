'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Plus, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

interface SurgeryRow {
  id: string
  surgery: string
  date: string
  outcome: string
  status: string
}

interface MedicalConditionRow {
  id: string
  condition: string
  onset: string
  currentStatus: string
  precaution: string
  contraindication: string
}

interface MedicationRow {
  id: string
  medication: string
  dosage: string
  frequency: string
  route: string
}

export default function MedicalHistoryPage() {
  const router = useRouter()
  const [surgeries, setSurgeries] = useState<SurgeryRow[]>([
    { id: '1', surgery: '', date: '', outcome: '', status: '' }
  ])
  const [conditions, setConditions] = useState<MedicalConditionRow[]>([
    { id: '1', condition: '', onset: '', currentStatus: '', precaution: '', contraindication: '' }
  ])
  const [medications, setMedications] = useState<MedicationRow[]>([
    { id: '1', medication: '', dosage: '', frequency: '', route: '' }
  ])

  const addSurgery = () => {
    setSurgeries([...surgeries, {
      id: Date.now().toString(),
      surgery: '',
      date: '',
      outcome: '',
      status: ''
    }])
  }

  const removeSurgery = (id: string) => {
    if (surgeries.length > 1) {
      setSurgeries(surgeries.filter(row => row.id !== id))
    }
  }

  const updateSurgery = (id: string, field: keyof SurgeryRow, value: string) => {
    setSurgeries(surgeries.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ))
  }

  const addCondition = () => {
    setConditions([...conditions, {
      id: Date.now().toString(),
      condition: '',
      onset: '',
      currentStatus: '',
      precaution: '',
      contraindication: ''
    }])
  }

  const removeCondition = (id: string) => {
    if (conditions.length > 1) {
      setConditions(conditions.filter(row => row.id !== id))
    }
  }

  const updateCondition = (id: string, field: keyof MedicalConditionRow, value: string) => {
    setConditions(conditions.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ))
  }

  const addMedication = () => {
    setMedications([...medications, {
      id: Date.now().toString(),
      medication: '',
      dosage: '',
      frequency: '',
      route: ''
    }])
  }

  const removeMedication = (id: string) => {
    if (medications.length > 1) {
      setMedications(medications.filter(row => row.id !== id))
    }
  }

  const updateMedication = (id: string, field: keyof MedicationRow, value: string) => {
    setMedications(medications.map(row =>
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
          <h2 className={styles.title}>Medical History</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>Medical History</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        {/* Surgery History Section */}
        <div className={styles.section}>
          <div className={styles.promptCard}>
            <label className={styles.label}>Surgery History</label>
            <p className={styles.promptText}>
              Document the patient's surgical history including procedure type, date, outcome, and current status.
            </p>
            <div className={styles.exampleBox}>
              Example: Lumbar fusion (L4-L5) - Date: 01/15/2023, Outcome: Successful, Status: Healed. Right knee arthroscopy - Date: 06/20/2022, Outcome: Partial improvement, Status: Ongoing rehabilitation.
            </div>
          </div>

          <div className={styles.tableContainer}>
            {surgeries.map((row) => (
              <div key={row.id} className={styles.tableRow}>
                {surgeries.length > 1 && (
                  <button
                    className={styles.removeButton}
                    onClick={() => removeSurgery(row.id)}
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                )}
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.surgery}
                    onChange={(e) => updateSurgery(row.id, 'surgery', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="lumbar-fusion">Lumbar Fusion</option>
                    <option value="knee-arthroscopy">Knee Arthroscopy</option>
                    <option value="hip-replacement">Hip Replacement</option>
                    <option value="shoulder-surgery">Shoulder Surgery</option>
                    <option value="cervical-fusion">Cervical Fusion</option>
                    <option value="rotator-cuff-repair">Rotator Cuff Repair</option>
                    <option value="acl-reconstruction">ACL Reconstruction</option>
                    <option value="meniscus-repair">Meniscus Repair</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="date"
                    className={styles.input}
                    value={row.date}
                    onChange={(e) => updateSurgery(row.id, 'date', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.outcome}
                    onChange={(e) => updateSurgery(row.id, 'outcome', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="successful">Successful</option>
                    <option value="partial">Partial Improvement</option>
                    <option value="complications">Complications</option>
                    <option value="unknown">Unknown</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.status}
                    onChange={(e) => updateSurgery(row.id, 'status', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="healed">Healed</option>
                    <option value="ongoing">Ongoing Rehabilitation</option>
                    <option value="chronic">Chronic Issues</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addButton} onClick={addSurgery}>
            <Plus size={20} />
            Add Items
          </button>
        </div>

        {/* Medical Conditions Section */}
        <div className={styles.section}>
          <div className={styles.promptCard}>
            <label className={styles.label}>Medical Conditions</label>
            <p className={styles.promptText}>
              Document the patient's medical conditions, including onset date, current status, precautions, and contraindications.
            </p>
            <div className={styles.exampleBox}>
              Example: Hypertension - Onset: 2018, Current Status: Controlled with medication, Precaution: Monitor blood pressure, Contraindication: None. Diabetes Type 2 - Onset: 2020, Current Status: Well-managed, Precaution: Monitor blood glucose, Contraindication: Avoid high-impact activities if blood sugar unstable.
            </div>
          </div>

          <div className={styles.tableContainer}>
            {conditions.map((row) => (
              <div key={row.id} className={styles.tableRow}>
                {conditions.length > 1 && (
                  <button
                    className={styles.removeButton}
                    onClick={() => removeCondition(row.id)}
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                )}
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.condition}
                    onChange={(e) => updateCondition(row.id, 'condition', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="hypertension">Hypertension</option>
                    <option value="diabetes-type1">Diabetes Type 1</option>
                    <option value="diabetes-type2">Diabetes Type 2</option>
                    <option value="heart-disease">Heart Disease</option>
                    <option value="copd">COPD</option>
                    <option value="asthma">Asthma</option>
                    <option value="arthritis">Arthritis</option>
                    <option value="osteoporosis">Osteoporosis</option>
                    <option value="stroke">Stroke</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g., 2020"
                    value={row.onset}
                    onChange={(e) => updateCondition(row.id, 'onset', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.currentStatus}
                    onChange={(e) => updateCondition(row.id, 'currentStatus', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="controlled">Controlled</option>
                    <option value="well-managed">Well-Managed</option>
                    <option value="stable">Stable</option>
                    <option value="unstable">Unstable</option>
                    <option value="active">Active</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter precautions"
                    value={row.precaution}
                    onChange={(e) => updateCondition(row.id, 'precaution', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter contraindications"
                    value={row.contraindication}
                    onChange={(e) => updateCondition(row.id, 'contraindication', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addButton} onClick={addCondition}>
            <Plus size={20} />
            Add Items
          </button>
        </div>

        {/* Medication History Section */}
        <div className={styles.section}>
          <div className={styles.promptCard}>
            <label className={styles.label}>Medication History</label>
            <p className={styles.promptText}>
              Document the patient's current medications including name, dosage, frequency, and route of administration.
            </p>
            <div className={styles.exampleBox}>
              Example: Lisinopril - Dosage: 10mg, Frequency: Once daily, Route: Oral. Metformin - Dosage: 500mg, Frequency: Twice daily, Route: Oral. Ibuprofen - Dosage: 400mg, Frequency: As needed, Route: Oral.
            </div>
          </div>

          <div className={styles.tableContainer}>
            {medications.map((row) => (
              <div key={row.id} className={styles.tableRow}>
                {medications.length > 1 && (
                  <button
                    className={styles.removeButton}
                    onClick={() => removeMedication(row.id)}
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                )}
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.medication}
                    onChange={(e) => updateMedication(row.id, 'medication', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="lisinopril">Lisinopril</option>
                    <option value="metformin">Metformin</option>
                    <option value="ibuprofen">Ibuprofen</option>
                    <option value="acetaminophen">Acetaminophen</option>
                    <option value="aspirin">Aspirin</option>
                    <option value="atorvastatin">Atorvastatin</option>
                    <option value="metoprolol">Metoprolol</option>
                    <option value="gabapentin">Gabapentin</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g., 10mg, 500mg"
                    value={row.dosage}
                    onChange={(e) => updateMedication(row.id, 'dosage', e.target.value)}
                  />
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.frequency}
                    onChange={(e) => updateMedication(row.id, 'frequency', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="once-daily">Once Daily</option>
                    <option value="twice-daily">Twice Daily</option>
                    <option value="three-times-daily">Three Times Daily</option>
                    <option value="four-times-daily">Four Times Daily</option>
                    <option value="as-needed">As Needed</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
                <div className={styles.tableCell}>
                  <select
                    className={styles.select}
                    value={row.route}
                    onChange={(e) => updateMedication(row.id, 'route', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="oral">Oral</option>
                    <option value="topical">Topical</option>
                    <option value="injection">Injection</option>
                    <option value="inhalation">Inhalation</option>
                    <option value="sublingual">Sublingual</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addButton} onClick={addMedication}>
            <Plus size={20} />
            Add Items
          </button>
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

