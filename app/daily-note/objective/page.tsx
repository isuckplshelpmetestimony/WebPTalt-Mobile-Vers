'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronDown, Check, Mic } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const sections = [
  {
    id: 'observation',
    name: 'Observation',
    prompt: 'Please describe your observations of the patient. Include posture, gait patterns, and any findings from palpation.',
    example: 'Example: "Patient presents with forward head posture and slight right shoulder elevation. Gait is antalgic with decreased weight-bearing on the right lower extremity. Palpation reveals tenderness over the right SI joint."',
    subsections: ['Posture', 'Gait', 'Palpation']
  },
  {
    id: 'general',
    name: 'General',
    prompt: 'Please provide general observations about the patient\'s overall presentation, vital signs, or any notable general findings.',
    example: 'Example: "Patient is alert and oriented. Vital signs are within normal limits. No signs of distress observed."'
  },
  {
    id: 'rom',
    name: 'ROM (Range of Motion)',
    prompt: 'Please document the patient\'s range of motion measurements. Include active and passive ROM, noting any limitations, pain, or restrictions.',
    example: 'Example: "Right shoulder flexion: 0-150° with pain at end range. External rotation: 0-45° limited by stiffness. Left shoulder WNL."'
  },
  {
    id: 'mmt',
    name: 'MMT (Manual Muscle Testing)',
    prompt: 'Please document manual muscle testing results. Include muscle groups tested, strength grades, and any pain or substitutions noted.',
    example: 'Example: "Right hip flexors: 4/5 with pain. Right quadriceps: 4/5. Right hamstrings: 4+/5. Left lower extremity: 5/5 throughout."'
  },
  {
    id: 'special-tests',
    name: 'Special Tests',
    prompt: 'Please document any special tests performed, including test names, results, and clinical significance.',
    example: 'Example: "Ober\'s test: Positive on right, indicating IT band tightness. Straight leg raise: Negative bilaterally. FABER test: Positive on right."'
  },
  {
    id: 'neurological',
    name: 'Neurological',
    prompt: 'Please document neurological findings including sensation, reflexes, coordination, and any neurological deficits.',
    example: 'Example: "Sensation intact to light touch throughout. Deep tendon reflexes: 2+ bilaterally. Proprioception intact. No signs of radiculopathy."'
  },
  {
    id: 'functional-testing',
    name: 'Functional Testing',
    prompt: 'Please document functional testing results, including balance, coordination, and functional movement assessments.',
    example: 'Example: "Single leg stance: 15 seconds on right, 30 seconds on left. TUG test: 12 seconds. Balance reactions: Fair on right, Good on left."'
  },
  {
    id: 'functional-limitations',
    name: 'Current Functional Limitations',
    prompt: 'Please document the patient\'s current functional limitations, including activities of daily living, work, or recreational activities affected.',
    example: 'Example: "Patient reports difficulty with prolonged standing (>10 minutes), lifting objects >10 lbs, and ascending stairs. Sleep is disrupted due to pain."'
  },
  {
    id: 'treatments',
    name: 'Treatments',
    prompt: 'Please document treatments provided during this session, including modalities, exercises, manual therapy, and patient response.',
    example: 'Example: "Applied ice to right SI joint for 15 minutes. Performed grade 2 mobilizations to right SI joint. Patient instructed in hip flexor stretching exercises."'
  }
]

export default function ObjectivePage() {
  const router = useRouter()
  const [openSections, setOpenSections] = useState<Set<string>>(new Set())
  const [sectionContent, setSectionContent] = useState<Record<string, string>>({})

  const toggleSection = (sectionId: string) => {
    const newOpen = new Set(openSections)
    if (newOpen.has(sectionId)) {
      newOpen.delete(sectionId)
    } else {
      newOpen.add(sectionId)
    }
    setOpenSections(newOpen)
  }

  const handleContentChange = (sectionId: string, content: string) => {
    setSectionContent(prev => ({
      ...prev,
      [sectionId]: content
    }))
  }

  const hasContent = (sectionId: string) => {
    return sectionContent[sectionId]?.trim().length > 0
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
        <h2 className={styles.title}>Objective</h2>
        <span className={styles.progress}>2 of 5</span>
      </header>

      <main className={styles.content}>
        {sections.map((section) => {
          const isOpen = openSections.has(section.id)
          const completed = hasContent(section.id)

          return (
            <div key={section.id} className={styles.accordionSection}>
              <button
                className={styles.accordionHeader}
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
              >
                <div className={styles.headerLeft}>
                  <h3 className={styles.sectionName}>{section.name}</h3>
                  {completed && (
                    <Check className={styles.checkmark} size={20} />
                  )}
                </div>
                <ChevronDown 
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                  size={20} 
                />
              </button>

              {isOpen && (
                <div className={styles.accordionContent}>
                  <div className={styles.promptCard}>
                    <div className={styles.promptHeader}>
                      <p className={styles.promptText}>{section.prompt}</p>
                      <button className={styles.micButton} aria-label="Start recording">
                        <Mic size={20} />
                      </button>
                    </div>
                    <div className={styles.exampleBox}>
                      {section.example}
                    </div>
                  </div>
                  
                  <textarea
                    className={styles.transcriptArea}
                    placeholder="Transcript will appear here..."
                    value={sectionContent[section.id] || ''}
                    onChange={(e) => handleContentChange(section.id, e.target.value)}
                    rows={6}
                  />
                </div>
              )}
            </div>
          )
        })}

        <button 
          className={styles.continueButton}
          onClick={() => router.push('/daily-note/goals')}
        >
          Continue to Goals
        </button>
      </main>
    </div>
  )
}

