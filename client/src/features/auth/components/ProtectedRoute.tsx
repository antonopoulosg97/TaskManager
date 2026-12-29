import {useAuth} from "../hooks/useAuth.ts";
import {Navigate, Outlet, useLocation} from "react-router";

const ProtectedRoute = () => {
    const { user, hasLoggedOut  } = useAuth();
    const location = useLocation();

    if (!user) return <Navigate to="/" replace state={hasLoggedOut ? null : {from: location.pathname}} />
    return <Outlet />
}
export default ProtectedRoute;