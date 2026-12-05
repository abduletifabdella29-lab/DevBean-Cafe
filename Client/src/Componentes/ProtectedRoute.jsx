import { Link, Outlet, useLocation } from 'react-router-dom'
import { HiLockClosed } from 'react-icons/hi'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute() {
    const { user, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        return (
            <p className="min-h-[85vh] flex items-center justify-center text-[#D7C6B9] font-['DM_Serif_Text']">
                Loading...
            </p>
        )
    }

    if (!user) {
        return (
            <main className="min-h-[85vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
                <HiLockClosed className="text-[#FFB74D] text-6xl" />

                <h1 className="text-white text-[28px] font-['DM_Serif_Text']">
                    Login Required
                </h1>

                <p className="text-[#D7C6B9] text-base font-['DM_Serif_Text'] max-w-md">
                    You are not logged in. <br />
                    Please log in or create an account to access this page.
                </p>

                <div className="flex items-center gap-4 mt-2">
                    <Link
                        to="/login"
                        state={{ from: location.pathname }}
                        className="px-6 py-3 rounded bg-[#FFB74D] text-black text-sm font-['DM_Serif_Text'] font-bold transition-all duration-300 hover:bg-[#ffa726]"
                    >
                        LOGIN
                    </Link>

                    <Link
                        to="/register"
                        state={{ from: location.pathname }}
                        className="px-6 py-3 rounded border border-[#FFB74D] text-[#FFB74D] text-sm font-['DM_Serif_Text'] font-bold transition-all duration-300 hover:bg-[#FFB74D] hover:text-black"
                    >
                        REGISTER
                    </Link>
                </div>
            </main>
        )
    }

    return <Outlet />
}