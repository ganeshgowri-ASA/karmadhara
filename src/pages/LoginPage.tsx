import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    // Simulate slight delay
    await new Promise(r => setTimeout(r, 400))
    const ok = login(username, password)
    if (ok) {
      navigate('/portal/home/overview', { replace: true })
    } else {
      setError('Invalid username or password. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.brandBlock}>
          <RelianceLogo />
          <h1 className={styles.portalTitle}>KarmaDhara</h1>
          <p className={styles.portalSub}>Enterprise Workflow Portal</p>
        </div>
        <p className={styles.tagline}>
          Streamlining operations across every business unit — powered by Reliance Industries.
        </p>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <RelianceLogo size={40} />
            <h2 className={styles.cardTitle}>Sign in</h2>
            <p className={styles.cardSub}>Use your corporate credentials to continue</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="username" className={styles.label}>Username</label>
              <input
                id="username"
                type="text"
                className={styles.input}
                placeholder="e.g. gowri.ganesh"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
                autoFocus
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input
                id="password"
                type="password"
                className={styles.input}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading || !username || !password}
            >
              {loading ? <Spinner /> : 'Sign In'}
            </button>
          </form>

          <p className={styles.hint}>
            Having trouble? Contact{' '}
            <a href="mailto:it-helpdesk@reliance.com" className={styles.link}>
              IT Helpdesk
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

function RelianceLogo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Reliance Industries"
    >
      <circle cx="28" cy="28" r="28" fill="#003087" />
      <text
        x="28"
        y="34"
        textAnchor="middle"
        fontSize="20"
        fontWeight="700"
        fontFamily="'Inter', sans-serif"
        fill="#ffffff"
        letterSpacing="-0.5"
      >
        RI
      </text>
    </svg>
  )
}

function Spinner() {
  return (
    <span
      style={{
        display: 'inline-block',
        width: 16,
        height: 16,
        border: '2px solid rgba(255,255,255,0.4)',
        borderTopColor: '#fff',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }}
    />
  )
}
