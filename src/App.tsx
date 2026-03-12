import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { PortalShell } from './components/PortalShell'
import { LoginPage } from './pages/LoginPage'
import { OverviewPage } from './pages/portal/home/OverviewPage'
import { TasksPage } from './pages/portal/home/TasksPage'
import { HealthSafetyPage } from './pages/portal/work/HealthSafetyPage'
import { ThreeDPrintingPage } from './pages/portal/work/ThreeDPrintingPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected portal routes */}
          <Route
            path="/portal"
            element={
              <ProtectedRoute>
                <PortalShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/portal/home/overview" replace />} />
            <Route path="home">
              <Route index element={<Navigate to="/portal/home/overview" replace />} />
              <Route path="overview" element={<OverviewPage />} />
              <Route path="tasks" element={<TasksPage />} />
            </Route>
            <Route path="work">
              <Route index element={<Navigate to="/portal/work/health-safety" replace />} />
              <Route path="health-safety" element={<HealthSafetyPage />} />
              <Route path="3d-printing" element={<ThreeDPrintingPage />} />
            </Route>
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/portal/home/overview" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
