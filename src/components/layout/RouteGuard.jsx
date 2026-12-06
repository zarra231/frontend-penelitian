import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../config/roles";

export default function RouteGuard({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Blokir eksplisit rute create penelitian untuk Mahasiswa
  if (
    user.role === ROLES.MAHASISWA &&
    location.pathname.startsWith("/mahasiswa/pelaksanaan-penelitian/penelitian/create")
  ) {
    return <Navigate to="/403" replace />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/403" replace />;
    }
  }

  return <Outlet />;
}
