import { useState, useRef, type FormEvent, type DragEvent } from 'react'
import styles from './HealthSafetyPage.module.css'

interface FormState {
  eventType: string
  dateTime: string
  location: string
  description: string
  severity: string
  witnesses: string
}

const INITIAL_FORM: FormState = {
  eventType: '',
  dateTime: '',
  location: '',
  description: '',
  severity: '',
  witnesses: '',
}

export function HealthSafetyPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [files, setFiles] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function addFiles(incoming: FileList | null) {
    if (!incoming) return
    setFiles(prev => [...prev, ...Array.from(incoming)])
  }

  function handleFileDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  function removeFile(index: number) {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 600))
    setSubmitting(false)
    setSubmitted(true)
  }

  function handleReset() {
    setForm(INITIAL_FORM)
    setFiles([])
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className={styles.root}>
        <PageHeader />
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <CheckCircleIcon />
          </div>
          <h2 className={styles.successTitle}>Report Submitted Successfully</h2>
          <p className={styles.successText}>
            Your Health &amp; Safety event has been logged. The relevant team will review it
            and reach out if additional information is required.
          </p>
          <p className={styles.successRef}>
            Reference #: HS-{Date.now().toString().slice(-6)}
          </p>
          <button className={styles.primaryBtn} onClick={handleReset}>
            Submit Another Report
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.root}>
      <PageHeader />

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {/* Row 1 */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="eventType">
              Event Type <span className={styles.required}>*</span>
            </label>
            <select
              id="eventType"
              name="eventType"
              className={styles.select}
              value={form.eventType}
              onChange={handleChange}
              required
            >
              <option value="">— Select event type —</option>
              <option value="near-miss">Near Miss</option>
              <option value="injury">Injury / Illness</option>
              <option value="property-damage">Property Damage</option>
              <option value="environmental">Environmental Incident</option>
              <option value="fire">Fire / Explosion</option>
              <option value="hazard">Hazard Observation</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="dateTime">
              Date &amp; Time <span className={styles.required}>*</span>
            </label>
            <input
              id="dateTime"
              name="dateTime"
              type="datetime-local"
              className={styles.input}
              value={form.dateTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="location">
            Location <span className={styles.required}>*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={styles.input}
            placeholder="e.g. Building 4, Floor 2, Chemical Storage Area"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>

        {/* Row 3 */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="description">
            Description <span className={styles.required}>*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={styles.textarea}
            rows={5}
            placeholder="Provide a detailed account of what happened, including sequence of events, equipment involved, and any immediate actions taken."
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        {/* Row 4 */}
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="severity">
              Severity <span className={styles.required}>*</span>
            </label>
            <select
              id="severity"
              name="severity"
              className={styles.select}
              value={form.severity}
              onChange={handleChange}
              required
            >
              <option value="">— Select severity —</option>
              <option value="low">Low — Minor, no injury</option>
              <option value="medium">Medium — Moderate, first aid required</option>
              <option value="high">High — Serious injury / significant damage</option>
              <option value="critical">Critical — Life threatening / major incident</option>
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="witnesses">
              Witnesses
            </label>
            <input
              id="witnesses"
              name="witnesses"
              type="text"
              className={styles.input}
              placeholder="Names of witnesses (comma separated)"
              value={form.witnesses}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Attachments */}
        <div className={styles.field}>
          <label className={styles.label}>Attachments</label>
          <div
            className={`${styles.dropZone} ${dragging ? styles.dropZoneDragging : ''}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleFileDrop}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && fileInputRef.current?.click()}
          >
            <UploadIcon />
            <p className={styles.dropText}>
              Drag &amp; drop files here, or <span className={styles.dropLink}>browse</span>
            </p>
            <p className={styles.dropSub}>Photos, documents, videos — max 25 MB each</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              style={{ display: 'none' }}
              onChange={e => addFiles(e.target.files)}
              accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
            />
          </div>

          {files.length > 0 && (
            <ul className={styles.fileList}>
              {files.map((f, i) => (
                <li key={i} className={styles.fileItem}>
                  <FileIcon />
                  <span className={styles.fileName}>{f.name}</span>
                  <span className={styles.fileSize}>({formatBytes(f.size)})</span>
                  <button
                    type="button"
                    className={styles.removeFile}
                    onClick={() => removeFile(i)}
                    aria-label={`Remove ${f.name}`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={handleReset}
            disabled={submitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={
              submitting ||
              !form.eventType ||
              !form.dateTime ||
              !form.location ||
              !form.description ||
              !form.severity
            }
          >
            {submitting ? (
              <span className={styles.spinner} />
            ) : (
              'Submit Report'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

function PageHeader() {
  return (
    <div>
      <div className={styles.breadcrumb}>Work / Health &amp; Safety</div>
      <div className={styles.pageHeader}>
        <ShieldIcon />
        <div>
          <h1 className={styles.pageTitle}>Report Safety Event</h1>
          <p className={styles.pageDesc}>
            Use this form to report any health, safety, or environmental incidents.
            All fields marked with <span style={{ color: '#dc2626' }}>*</span> are required.
          </p>
        </div>
      </div>
    </div>
  )
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// ── Icons ──────────────────────────────────────────────

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#003087"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function UploadIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9ca3af"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  )
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#059669"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
