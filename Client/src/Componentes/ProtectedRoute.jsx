import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { user, loading, useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute() {
    const {loading, user} = useAuth()
    const location = useLocation()
    
}