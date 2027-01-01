import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Sends guests to login, and signed-in users of the other role to their own dashboard
const RequireAuth = ({ role }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    if (role && user.role !== role) return <Navigate to={`/dashboard/${user.role}`} replace />;
    return <Outlet />;
};

export default RequireAuth;
