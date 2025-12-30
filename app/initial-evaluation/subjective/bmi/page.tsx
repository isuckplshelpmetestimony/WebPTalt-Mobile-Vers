'use client'

import { useState, useMemo } from 'react'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function BMIPage() {
  const router = useRouter()
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')

  const bmi = useMemo(() => {
    const heightNum = parseFloat(height)
    const weightNum = parseFloat(weight)
    
    if (heightNum > 0 && weightNum > 0) {
      // BMI formula: (weight in pounds / (height in inches)^2) * 703
      const calculated = (weightNum / (heightNum * heightNum)) * 703
      return calculated.toFixed(1)
    }
    return null
  }, [height, weight])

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
          <h2 className={styles.title}>BMI</h2>
          <div className={styles.breadcrumb}>
            <span>Subjective</span>
            <ChevronRight size={16} />
            <span>BMI</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.formContainer}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Height (inches)</label>
            <input
              type="number"
              className={styles.largeInput}
              placeholder="0"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Weight (pounds)</label>
            <input
              type="number"
              className={styles.largeInput}
              placeholder="0"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {bmi && (
            <div className={styles.bmiDisplay}>
              <div className={styles.bmiLabel}>BMI</div>
              <div className={styles.bmiValue}>{bmi}</div>
            </div>
          )}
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

