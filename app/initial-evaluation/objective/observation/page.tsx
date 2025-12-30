'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const observationSections = [
  {
    id: 'posture-gait',
    label: 'Posture/Gait',
    prompt: 'Please describe your observations of the patient\'s posture and gait patterns.',
    example: 'Example: "Patient presents with forward head posture and slight right shoulder elevation. Gait is antalgic with decreased weight-bearing on the right lower extremity."'
  },
  {
    id: 'general',
    label: 'General',
    prompt: 'Please provide general observations about the patient\'s overall presentation, vital signs, or any notable general findings.',
    example: 'Example: "Patient is alert and oriented. Vital signs are within normal limits. No signs of distress observed."'
  },
  {
    id: 'rom',
    label: 'ROM (Range of Motion)',
    prompt: 'Please document the patient\'s range of motion measurements. Include active and passive ROM, noting any limitations, pain, or restrictions.',
    example: 'Example: "Right shoulder flexion: 0-150° with pain at end range. External rotation: 0-45° limited by stiffness. Left shoulder WNL."'
  },
  {
    id: 'mmt',
    label: 'MMT (Manual Muscle Testing)',
    prompt: 'Please document manual muscle testing results. Include muscle groups tested, strength grades, and any pain or substitutions noted.',
    example: 'Example: "Right hip flexors: 4/5 with pain. Right quadriceps: 4/5. Right hamstrings: 4+/5. Left lower extremity: 5/5 throughout."'
  },
  {
    id: 'special-tests',
    label: 'Special Tests',
    prompt: 'Please document any special tests performed, including test names, results, and clinical significance.',
    example: 'Example: "Ober\'s test: Positive on right, indicating IT band tightness. Straight leg raise: Negative bilaterally. FABER test: Positive on right."'
  },
  {
    id: 'neurological',
    label: 'Neurological',
    prompt: 'Please document neurological findings including sensation, reflexes, coordination, and any neurological deficits.',
    example: 'Example: "Sensation intact to light touch throughout. Deep tendon reflexes: 2+ bilaterally. Proprioception intact. No signs of radiculopathy."'
  },
  {
    id: 'functional-testing',
    label: 'Functional Testing',
    prompt: 'Please document functional testing results, including balance, coordination, and functional movement assessments.',
    example: 'Example: "Single leg stance: 15 seconds on right, 30 seconds on left. TUG test: 12 seconds. Balance reactions: Fair on right, Good on left."'
  },
  {
    id: 'palpation',
    label: 'Palpation',
    prompt: 'Please document findings from palpation, including areas of tenderness, muscle tension, or other notable findings.',
    example: 'Example: "Palpation reveals tenderness over the right SI joint. Increased muscle tension noted in right paraspinal muscles. Left side palpation WNL."'
  }
]

export default function ObservationPage() {
  const router = useRouter()
  const [content, setContent] = useState<Record<string, string>>({})

  const handleContentChange = (sectionId: string, value: string) => {
    setContent(prev => ({
      ...prev,
      [sectionId]: value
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
          <h2 className={styles.title}>Observation</h2>
          <div className={styles.breadcrumb}>
            <span>Objective</span>
            <ChevronRight size={16} />
            <span>Observation</span>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        {observationSections.map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
              <button className={styles.micButton} aria-label="Start recording">
                <Mic size={20} />
              </button>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
            <textarea
              className={styles.transcriptArea}
              placeholder="Transcript will appear here..."
              value={content[section.id] || ''}
              onChange={(e) => handleContentChange(section.id, e.target.value)}
              rows={4}
            />
          </div>
        ))}

        <button 
          className={styles.saveButton}
          onClick={() => router.push('/initial-evaluation/objective')}
        >
          Save & Continue
        </button>
      </main>
    </div>
  )
}

