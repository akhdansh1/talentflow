import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import TalentInventory from './pages/TalentInventory';
import Forecasting from './pages/Forecasting';
import GapAnalysis from './pages/GapAnalysis';
import Scenarios from './pages/Scenarios';
import Approvals from './pages/Approvals';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Help from './pages/Help';
import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="talent-inventory" element={<TalentInventory />} />
            <Route path="forecasting" element={<Forecasting />} />
            
            {/* HR Manager and Admin only */}
            <Route
              path="gap-analysis"
              element={
                <ProtectedRoute requiredRoles={['admin', 'hr_manager', 'department_manager']}>
                  <GapAnalysis />
                </ProtectedRoute>
              }
            />
            <Route
              path="scenarios"
              element={
                <ProtectedRoute requiredRoles={['admin', 'hr_manager', 'department_manager']}>
                  <Scenarios />
                </ProtectedRoute>
              }
            />
            
            {/* Admin and HR Manager only */}
            <Route
              path="approvals"
              element={
                <ProtectedRoute requiredRoles={['admin', 'hr_manager']}>
                  <Approvals />
                </ProtectedRoute>
              }
            />
            
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="help" element={<Help />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
