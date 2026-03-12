import { useAuth } from '../../../context/AuthContext'
import styles from './OverviewPage.module.css'

export function OverviewPage() {
  const { user } = useAuth()

  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>Welcome back, {user?.displayName ?? 'User'}</h1>
      <p className={styles.sub}>Here's your portal overview for today.</p>

      <div className={styles.grid}>
        <StatCard label="Open Tasks" value="4" color="#003087" />
        <StatCard label="Pending Approvals" value="2" color="#0052cc" />
        <StatCard label="Incidents Reported" value="1" color="#d97706" />
        <StatCard label="Notifications" value="7" color="#059669" />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        <div className={styles.activityList}>
          {ACTIVITY.map((a, i) => (
            <div key={i} className={styles.activityItem}>
              <span className={styles.activityDot} style={{ background: a.color }} />
              <div>
                <p className={styles.activityText}>{a.text}</p>
                <p className={styles.activityTime}>{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className={styles.statCard}>
      <span className={styles.statValue} style={{ color }}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

const ACTIVITY = [
  { text: 'Health & Safety incident submitted', time: '2 hours ago', color: '#d97706' },
  { text: 'Task "Q1 Review" marked complete', time: '5 hours ago', color: '#059669' },
  { text: 'New approval request received', time: 'Yesterday', color: '#0052cc' },
  { text: 'Portal session started', time: 'Today, 09:00', color: '#6b7280' },
]
