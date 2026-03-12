import React from 'react'
import IncidentDashboard from '../../../components/ui/IncidentDashboard'
import { RP2_INCIDENTS } from '../../../data/incidents'

export default function IncidentDashboardRP2() {
  return (
    <IncidentDashboard
      title="RP2 Incident Management"
      subtitle="Regasification Plant 2 — Operational Incident Tracker"
      incidents={RP2_INCIDENTS}
    />
  )
}
