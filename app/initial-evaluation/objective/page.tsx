'use client'

import { useState } from 'react'
import { ArrowLeft, Mic, MicOff } from 'lucide-react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const objectiveSections = [
  {
    id: 'observation-posture',
    label: 'Observation - Posture',
    prompt: 'Describe the patient\'s posture. What postural deviations or asymmetries did you observe?',
    example: 'Example: "Patient presents with forward head posture and slight right shoulder elevation. Kyphotic thoracic spine with increased lumbar lordosis."'
  },
  {
    id: 'observation-gait',
    label: 'Observation - Gait',
    prompt: 'Describe the patient\'s gait patterns. How do they walk? Note any abnormalities, compensations, or asymmetries.',
    example: 'Example: "Gait is antalgic with decreased weight-bearing on the right lower extremity. Patient demonstrates decreased right arm swing and shortened stance phase on the right."'
  },
  {
    id: 'observation-palpation',
    label: 'Observation - Palpation',
    prompt: 'What palpation findings did you observe? Note any areas of tenderness, muscle tension, or other notable findings.',
    example: 'Example: "Palpation reveals tenderness over the right SI joint. Increased muscle tension noted in right paraspinal muscles. Left side palpation WNL."'
  },
  {
    id: 'arom',
    label: 'AROM (Active Range of Motion)',
    prompt: 'What active range of motion measurements did you take? For each motion tested, specify: the motion name (e.g., shoulder flexion, knee extension), the right side range measurement, the right side gross strength rating, the left side range measurement, the left side gross strength rating, and the units if not degrees.',
    example: 'Example: "Shoulder flexion: Right 0-150 degrees, Right gross strength 4 out of 5, Left 0-180 degrees, Left gross strength 5 out of 5, units in degrees. Knee extension: Right 0-120 degrees, Right gross strength 4+ out of 5, Left 0-135 degrees, Left gross strength 5 out of 5, units in degrees."'
  },
  {
    id: 'prom',
    label: 'PROM (Passive Range of Motion)',
    prompt: 'What passive range of motion measurements did you take? For each motion tested, specify: the motion name (e.g., shoulder flexion, knee extension), the right side range measurement, the right side gross strength rating, the left side range measurement, the left side gross strength rating, and the units if not degrees.',
    example: 'Example: "Shoulder flexion passive: Right 0-165 degrees, Right gross strength 4 out of 5, Left 0-180 degrees, Left gross strength 5 out of 5, units in degrees. Knee extension passive: Right 0-125 degrees, Right gross strength 4+ out of 5, Left 0-135 degrees, Left gross strength 5 out of 5, units in degrees."'
  },
  {
    id: 'arom-prom-comments',
    label: 'AROM/PROM Comments',
    prompt: 'Are there any additional comments about the motion measurements? Note any pain, restrictions, or notable findings that weren\'t captured in the measurements.',
    example: 'Example: "Patient demonstrates significant limitation in right shoulder external rotation. Pain reported at 45 degrees. Left side within normal limits."'
  },
  {
    id: 'girth',
    label: 'Girth',
    prompt: 'What girth measurements did you take? For each measurement, specify: the measurement type or location (e.g., thigh, calf, arm), the left side measurement value, the right side measurement value, and the units if not inches.',
    example: 'Example: "Thigh girth: Left 43 inches, Right 45 inches, units in inches. Calf girth: Left 37 inches, Right 38 inches, units in inches. Arm girth: Left 28 inches, Right 30 inches, units in inches."'
  },
  {
    id: 'measurement',
    label: 'Measurement',
    prompt: 'What other measurements did you take during the evaluation? For each measurement, specify: the location or anatomical site, right or left side, the units used, and the measurement value.',
    example: 'Example: "Right leg length: 92cm. Left leg length: 91cm. Right arm length: 75cm. Left arm length: 75cm."'
  },
  {
    id: 'manual-muscle-testing',
    label: 'Muscle Testing',
    prompt: 'What manual muscle testing did you perform? For each muscle tested, specify: the muscle name, the right side grade or strength rating, and the left side grade or strength rating.',
    example: 'Example: "Hip flexors: Right grade 4 out of 5, Left grade 5 out of 5. Quadriceps: Right grade 4 out of 5, Left grade 5 out of 5. Hamstrings: Right grade 4+ out of 5, Left grade 5 out of 5. Shoulder abductors: Right grade 3+ out of 5, Left grade 5 out of 5."'
  },
  {
    id: 'scale-tons',
    label: 'Scale/Tons',
    prompt: 'Did you use any scale or tons measurements? If so, specify: which scale was used, the right side measurement, and the left side measurement.',
    example: 'Example: "Using 5-point scale: Right grip strength: 4/5. Left grip strength: 5/5."'
  },
  {
    id: 'special-tests',
    label: 'Special Tests',
    prompt: 'What special tests did you perform? For each test, specify: the test name, the right side result (positive or negative), and the left side result (positive or negative).',
    example: 'Example: "Ober\'s test: Right positive, Left negative. Straight leg raise: Right negative, Left negative. FABER test: Right positive, Left negative. Neer\'s test: Right positive, Left negative."'
  },
  {
    id: 'numbness-tingling',
    label: 'Numbness/Tingling',
    prompt: 'Does the patient report any numbness or tingling? If yes, specify: the location or distribution, right or left side, the pattern or nerve distribution if applicable, and the severity or frequency.',
    example: 'Example: "Patient reports numbness and tingling in right thumb and index finger, consistent with median nerve distribution. Left side: No numbness or tingling reported."'
  },
  {
    id: 'myotome',
    label: 'Myotomes',
    prompt: 'What myotome testing did you perform? For each myotome level tested, specify: the myotome level (e.g., C5, C6, L5), the right side finding, and the left side finding.',
    example: 'Example: "C5 myotome: Right 4 out of 5, Left 5 out of 5. C6 myotome: Right 4 out of 5, Left 5 out of 5. C7 myotome: Right 5 out of 5, Left 5 out of 5. L5 myotome: Right 4 out of 5, Left 5 out of 5."'
  },
  {
    id: 'dermatome',
    label: 'Dermatomes',
    prompt: 'What dermatome testing did you perform? For each dermatome level tested, specify: the dermatome level (e.g., C6, C7, L5), the right side finding, and the left side finding.',
    example: 'Example: "C6 dermatome: Right decreased sensation, Left intact. C7 dermatome: Right intact, Left intact. L5 dermatome: Right decreased sensation, Left intact."'
  },
  {
    id: 'reflexes',
    label: 'Reflexes',
    prompt: 'What reflex testing did you perform? For each reflex tested, specify: the reflex name (e.g., biceps, triceps, patellar, Achilles), the right side finding, and the left side finding.',
    example: 'Example: "Biceps reflex: Right 2+, Left 2+. Triceps reflex: Right 2+, Left 2+. Patellar reflex: Right 2+, Left 2+. Achilles reflex: Right 1+, Left 2+."'
  },
  {
    id: 'functional-rating',
    label: 'Functional Testing (LEFS, DASH, Sit-Stand, etc.)',
    prompt: 'What functional testing did you perform? Document the functional assessment results and scores, including test names (e.g., LEFS, DASH, Sit-Stand), the scores obtained, and any relevant details.',
    example: 'Example: "DASH score: 45 out of 100 indicating moderate disability. LEFS score: 52 out of 80. Sit-Stand test: Patient completed 8 repetitions in 30 seconds. TUG test: 12 seconds. Single leg stance: Right 15 seconds, Left 30 seconds."'
  },
  {
    id: 'current-functional-limitations',
    label: 'Current Functional Limitations',
    prompt: 'What are the patient\'s current functional limitations? Document any limitations affecting daily activities, work, or recreational activities.',
    example: 'Example: "Patient reports difficulty with overhead activities, lifting objects greater than 10 pounds, and sleeping on right side. Limited ability to perform work-related tasks requiring right arm elevation. Difficulty with recreational activities including golf."'
  },
  {
    id: 'treatments-performed',
    label: 'Treatments Performed',
    prompt: 'What treatments did you perform during this session? For each treatment, specify: whether it was performed or not performed, the CPT code, the treatment description or exercise name, the settings or modality parameters if applicable, and the justification based on patient goals. Remember: units are calculated as 1 unit per 15 minutes.',
    example: 'Example: "Treatment 1: Status performed, CPT code 97110 Therapeutic Exercise, Treatment AROM extension and lateral spine rotation exercises, Settings 10 minutes at level 1, Justification to improve range of motion and reduce pain. Treatment 2: Status performed, CPT code 97112 Neuromuscular Reeducation, Treatment Core strengthening exercises, Settings 15 minutes, Justification to improve core stability and support lumbar spine."'
  }
]

const assessmentSections = [
  {
    id: 'problem-list',
    label: 'Problem List',
    prompt: 'What problems does the patient have? List each problem or diagnosis separately. Include ICD-10 codes if applicable.',
    example: 'Example: "Problem 1: Lumbar radiculopathy, likely L5-S1. Problem 2: Right hip bursitis, M70.60. Problem 3: Decreased core stability."'
  },
  {
    id: 'assessment-findings',
    label: 'Assessment Findings',
    prompt: 'What is your primary assessment of the patient\'s condition? Provide the clinical assessment findings and evaluation.',
    example: 'Example: "Lumbar radiculopathy, likely L5-S1. Patient requires physical therapy intervention to address pain, improve function, and prevent chronicity."'
  },
  {
    id: 'potential-to-reach-goals',
    label: 'Potential To Reach Goals',
    prompt: 'What is the patient\'s potential to reach their goals? Select from: Excellent, Good, Fair, or Poor.',
    example: 'Example: "The patient\'s potential to reach goals is Good."'
  },
  {
    id: 'overall-assessment',
    label: 'Overall Assessment',
    prompt: 'What is your overall assessment? Provide a comprehensive summary of the patient\'s status and evaluation.',
    example: 'Example: "Initial evaluation complete. Patient requires comprehensive physical therapy for lumbar radiculopathy. Patient demonstrates good potential for recovery with continued intervention."'
  }
]

export default function InitialEvaluationObjectivePage() {
  const router = useRouter()
  
  // Recording state
  const [isRecording, setIsRecording] = useState(false)

  const toggleRecording = () => {
    setIsRecording(prev => !prev)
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
        <div className={styles.headerRight}>
          {isRecording && (
            <span className={styles.recordingIndicator}>
              <span className={styles.recordingDot}></span>
              Recording
            </span>
          )}
          <button
            className={`${styles.mainMicButton} ${isRecording ? styles.recording : ''}`}
            onClick={toggleRecording}
            aria-label={isRecording ? 'Stop recording' : 'Start recording'}
          >
            {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
        </div>
      </header>

      <main className={styles.content}>
        {/* Observation Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Observation (Posture, Gait, Palpation)</h3>
        </div>
        {objectiveSections.filter(section => section.id.startsWith('observation')).map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
          </div>
        ))}

        {/* General Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>General</h3>
        </div>
        {objectiveSections.filter(section => section.id === 'arom' || section.id === 'prom' || section.id === 'arom-prom-comments').map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
          </div>
        ))}

        {/* Neurological Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Neurological</h3>
        </div>
        {objectiveSections.filter(section => section.id === 'myotome' || section.id === 'dermatome' || section.id === 'reflexes').map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
          </div>
        ))}

        {/* Other Objective Sections */}
        {objectiveSections.filter(section => !section.id.startsWith('observation') && section.id !== 'arom' && section.id !== 'prom' && section.id !== 'arom-prom-comments' && section.id !== 'myotome' && section.id !== 'dermatome' && section.id !== 'reflexes').map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
          </div>
        ))}

        {/* Goals Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Goals</h3>
        </div>
        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Short-term Goals</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What are the patient's short-term goals? List each short-term goal separately.
            </p>
            <div className={styles.exampleBox}>
              Example: "Short-term goal 1: Improve lumbar ROM to within functional limits. Short-term goal 2: Reduce pain to 2/10 or less. Short-term goal 3: Improve functional mobility for activities of daily living."
            </div>
          </div>
        </div>
        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Long-term Goals</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What are the patient's long-term goals? List each long-term goal separately.
            </p>
            <div className={styles.exampleBox}>
              Example: "Long-term goal 1: Return to work without restrictions. Long-term goal 2: Resume recreational activities including golf. Long-term goal 3: Maintain pain-free functional status."
            </div>
          </div>
        </div>

        {/* Assessment Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Assessment</h3>
        </div>
        {assessmentSections.map((section) => (
          <div key={section.id} className={styles.sectionCard}>
            <div className={styles.cardHeader}>
              <label className={styles.label}>{section.label}</label>
            </div>
            <div className={styles.promptCard}>
              <p className={styles.promptText}>{section.prompt}</p>
              <div className={styles.exampleBox}>
                {section.example}
              </div>
            </div>
          </div>
        ))}

        {/* Plan Section */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Plan</h3>
        </div>
        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Other Recommendations</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What other recommendations do you have for this patient? Include any referrals, lifestyle modifications, or additional interventions.
            </p>
            <div className={styles.exampleBox}>
              Example: "Recommend patient continue with home exercise program. Suggest ergonomic evaluation at workplace. Consider referral to nutritionist for weight management."
            </div>
          </div>
        </div>

        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Frequency</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What is the recommended treatment frequency? Specify how often the patient should receive treatment (e.g., 1x per week, 2x per week, 3x per week, daily, or as needed).
            </p>
            <div className={styles.exampleBox}>
              Example: "Treatment frequency: 2x per week. Patient should attend physical therapy sessions twice weekly for optimal progress."
            </div>
          </div>
        </div>

        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Duration</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What is the recommended treatment duration? Specify the length of the treatment plan (e.g., 2 weeks, 4 weeks, 6 weeks, 8 weeks, 12 weeks, or ongoing).
            </p>
            <div className={styles.exampleBox}>
              Example: "Treatment duration: 6 weeks. Patient will be re-evaluated after 6 weeks of treatment to assess progress and determine if continued care is needed."
            </div>
          </div>
        </div>

        <div className={styles.sectionCard}>
          <div className={styles.cardHeader}>
            <label className={styles.label}>Treatment Plan</label>
          </div>
          <div className={styles.promptCard}>
            <p className={styles.promptText}>
              What is the detailed treatment plan for this patient? Specify the interventions, progression plan, and patient education components.
            </p>
            <div className={styles.exampleBox}>
              Example: "Continue with manual therapy to right SI joint 2x/week. Progress to advanced core strengthening exercises. Patient education on proper lifting techniques."
            </div>
          </div>
        </div>

        <button 
          className={styles.submitButton}
          onClick={() => router.push('/initial-evaluation/review')}
        >
          Review & Submit
        </button>
      </main>
    </div>
  )
}
