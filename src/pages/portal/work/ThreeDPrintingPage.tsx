import styles from './ThreeDPrintingPage.module.css'

export function ThreeDPrintingPage() {
  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>Work / 3D Printing</div>

      <div className={styles.pageHeader}>
        <PrintIcon />
        <div>
          <h1 className={styles.pageTitle}>3D Printing Services</h1>
          <p className={styles.pageDesc}>
            Submit and track 3D printing jobs across Reliance manufacturing facilities.
          </p>
        </div>
      </div>

      <div className={styles.banner}>
        <div className={styles.bannerLeft}>
          <ConstructionIcon />
          <div>
            <p className={styles.bannerTitle}>Coming Soon</p>
            <p className={styles.bannerText}>
              This module is under active development. Prototype printing, material selection,
              job scheduling, and print queue management will be available here.
            </p>
          </div>
        </div>
      </div>

      <div className={styles.featureGrid}>
        {FEATURES.map(f => (
          <div key={f.title} className={styles.featureCard}>
            <div className={styles.featureIcon}>{f.icon}</div>
            <p className={styles.featureTitle}>{f.title}</p>
            <p className={styles.featureText}>{f.desc}</p>
            <span className={styles.badge}>Planned</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const FEATURES = [
  {
    title: 'Job Submission',
    desc: 'Upload STL/OBJ files and configure print parameters.',
    icon: <UploadIcon />,
  },
  {
    title: 'Material Library',
    desc: 'Browse available filaments, resins, and specialty materials.',
    icon: <LayersIcon />,
  },
  {
    title: 'Print Queue',
    desc: 'Monitor live queue status across all connected printers.',
    icon: <QueueIcon />,
  },
  {
    title: 'Approval Workflow',
    desc: 'Route jobs through department approvals before printing.',
    icon: <ApprovalIcon />,
  },
]

// ── Icons ───────────────────────────────────────────────

function PrintIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  )
}

function ConstructionIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0052cc"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M12 12h.01" />
      <path d="M17 12h.01" />
      <path d="M7 12h.01" />
    </svg>
  )
}

function UploadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

function QueueIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  )
}

function ApprovalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
