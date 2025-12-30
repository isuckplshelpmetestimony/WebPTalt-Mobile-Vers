import styles from './SkeletonLoader.module.css'

interface SkeletonLoaderProps {
  lines?: number
  className?: string
}

export default function SkeletonLoader({ lines = 3, className = '' }: SkeletonLoaderProps) {
  return (
    <div className={`${styles.skeletonContainer} ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={styles.skeletonLine}
          style={{
            width: index === lines - 1 ? '75%' : '100%',
          }}
        />
      ))}
    </div>
  )
}

