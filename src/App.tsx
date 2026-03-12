import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PortalLayout from './layouts/PortalLayout'
import ApprovalsPage from './pages/portal/approvals/ApprovalsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/portal" element={<PortalLayout />}>
          <Route index element={<Navigate to="home/approvals" replace />} />
          <Route path="home/approvals" element={<ApprovalsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/portal/home/approvals" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
