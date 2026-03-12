import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './PortalShell.module.css'

const NAV_ITEMS = [
  {
    section: 'Home',
    icon: HomeIcon,
    basePath: '/portal/home',
    children: [
      { label: 'Overview', path: '/portal/home/overview' },
      { label: 'My Tasks', path: '/portal/home/tasks' },
    ],
  },
  {
    section: 'Work',
    icon: WorkIcon,
    basePath: '/portal/work',
    children: [
      { label: 'Health & Safety', path: '/portal/work/health-safety' },
      { label: '3D Printing', path: '/portal/work/3d-printing' },
    ],
  },
]

export function PortalShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    Home: true,
    Work: true,
  })

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  function toggleSection(section: string) {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <div className={styles.root}>
      {/* Top bar */}
      <header className={styles.topbar}>
        <div className={styles.topbarLeft}>
          <RelianceLogo />
          <span className={styles.topbarTitle}>KarmaDhara</span>
          <span className={styles.topbarDivider} />
          <span className={styles.topbarSub}>Enterprise Portal</span>
        </div>
        <div className={styles.topbarRight}>
          <span className={styles.userChip}>
            <UserIcon />
            <span>{user?.displayName ?? user?.username}</span>
          </span>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </header>

      <div className={styles.body}>
        {/* Sidebar */}
        <nav className={styles.sidebar}>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const expanded = expandedSections[item.section] ?? true
            return (
              <div key={item.section} className={styles.navGroup}>
                <button
                  className={styles.navGroupHeader}
                  onClick={() => toggleSection(item.section)}
                  aria-expanded={expanded}
                >
                  <Icon />
                  <span>{item.section}</span>
                  <span className={`${styles.chevron} ${expanded ? styles.chevronOpen : ''}`}>
                    <ChevronIcon />
                  </span>
                </button>
                {expanded && (
                  <ul className={styles.navList}>
                    {item.children.map(child => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>

        {/* Main content */}
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

// ── Icons ───────────────────────────────────────────────

function RelianceLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="28" r="28" fill="#003087" />
      <text x="28" y="34" textAnchor="middle" fontSize="20" fontWeight="700"
        fontFamily="'Inter', sans-serif" fill="#ffffff" letterSpacing="-0.5">
        RI
      </text>
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function WorkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
