import {useAuth} from "../hooks/useAuth.ts";
import {Navigate, Outlet, useLocation} from "react-router";

const ProtectedRoute = () => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) return <Navigate to="/" replace state={{from: location.pathname + location.search}} />
    return <Outlet />
}
export default ProtectedRoute;