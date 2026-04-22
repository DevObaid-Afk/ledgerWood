import { Navigate, Outlet } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export function ProtectedRoute() {
  const isAuthenticated = useAppStore((state) => state.auth.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
