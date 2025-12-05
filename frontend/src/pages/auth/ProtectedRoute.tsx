import {useAuth} from "../../context/AuthContext.tsx";
import {Navigate, Outlet} from "react-router";
type Role = "admin" | "user"
type RoleType = {
    allowedRoles: Role[];
}
export function ProtectedRoute({ allowedRoles } : RoleType)  {
    const { user, loading } = useAuth()
    if(loading) return null
    if(!user) return <Navigate to="/" />
    if(allowedRoles && !allowedRoles.includes(user.role as Role)) return <Navigate to="/" />
    return <Outlet/>
}