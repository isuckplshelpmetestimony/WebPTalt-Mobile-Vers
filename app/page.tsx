import Link from 'next/link'
import { FileText, Calendar } from 'lucide-react'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>PT Transcript</h1>
      </header>

      <main className={styles.main}>
        <Link href="/initial-evaluation/subjective" className={styles.card}>
          <FileText className={styles.icon} size={48} aria-hidden="true" />
          <h2 className={styles.cardTitle}>Initial Evaluation</h2>
          <p className={styles.cardSubtitle}>
            View guided prompts for initial evaluation
          </p>
        </Link>

        <Link href="/daily-note/subjective" className={styles.card}>
          <Calendar className={styles.icon} size={48} aria-hidden="true" />
          <h2 className={styles.cardTitle}>Daily Note</h2>
          <p className={styles.cardSubtitle}>
            View guided prompts for daily visit notes
          </p>
        </Link>
      </main>
    </div>
  )
}

