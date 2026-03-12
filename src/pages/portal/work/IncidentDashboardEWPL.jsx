import React from 'react'
import IncidentDashboard from '../../../components/ui/IncidentDashboard'
import { EWPL_INCIDENTS } from '../../../data/incidents'

export default function IncidentDashboardEWPL() {
  return (
    <IncidentDashboard
      title="EWPL Incident Management"
      subtitle="East West Pipeline Limited — Operational Incident Tracker"
      incidents={EWPL_INCIDENTS}
    />
  )
}
