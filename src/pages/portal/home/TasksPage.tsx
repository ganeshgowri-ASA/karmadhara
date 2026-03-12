import styles from './TasksPage.module.css'

export function TasksPage() {
  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>My Tasks</h1>
      <p className={styles.sub}>Your assigned tasks and action items.</p>
      <div className={styles.placeholder}>
        <TaskIcon />
        <p>No pending tasks at this time.</p>
      </div>
    </div>
  )
}

function TaskIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#9ca3af"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  )
}
