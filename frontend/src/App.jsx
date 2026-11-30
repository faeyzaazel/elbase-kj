import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import StudentDetail from './pages/StudentDetail';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('elbase_token');
  return token ? children : <Navigate to="/login?next=/dashboard" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login?next=/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/student/:npm"
          element={
            <PrivateRoute>
              <StudentDetail />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}