import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PortalLayout from './components/layout/PortalLayout'
import PortalHome from './pages/portal/PortalHome'
import IncidentDashboardEWPL from './pages/portal/work/IncidentDashboardEWPL'
import IncidentDashboardRP2 from './pages/portal/work/IncidentDashboardRP2'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/portal" replace />} />
        <Route path="/portal" element={<PortalLayout />}>
          <Route index element={<PortalHome />} />
          <Route path="work/incident-ewpl" element={<IncidentDashboardEWPL />} />
          <Route path="work/incident-rp2"  element={<IncidentDashboardRP2 />} />
          <Route path="*" element={
            <div className="text-center py-20 text-slate-400">
              <p className="text-4xl font-bold mb-2">404</p>
              <p className="text-sm">Page not found</p>
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
