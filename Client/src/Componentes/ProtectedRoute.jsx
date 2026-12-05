import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { user, loading, useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute() {
    const {loading, user} = useAuth()
    const location = useLocation()

    if (loading) {
        return(
            <p className="text-[#D7C6B9] text-center py-20 font-['DM_Serif_Text']">
                Loading...
            </p>
        )
    }

    if (user) {
        return <Navigate to="/login" replace state={{ from: location.pathname }}/>
    }

    return <Outlet/>
}