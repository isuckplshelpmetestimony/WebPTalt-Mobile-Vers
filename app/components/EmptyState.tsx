import { LucideIcon } from 'lucide-react'
import styles from './EmptyState.module.css'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  message?: string
}

export default function EmptyState({ icon: Icon, title, message }: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <Icon className={styles.icon} size={48} />
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  )
}

