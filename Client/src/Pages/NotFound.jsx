import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { CoffeeCup } from '../Componentes/StatusView.jsx'

export default function NotFound() {
    const navigate = useNavigate()
    const location = useLocation()

    // 'default' means the page was opened directly, so there is nowhere to go back to
    const canGoBack = location.key !== 'default'

    return (
        <main className="min-h-[85vh] flex flex-col items-center justify-center gap-5 px-6 text-center devbean-fade-up">
            {/* 4 (cup) 4 */}
            <div
                className="flex items-end justify-center gap-1 text-[#FFB74D] font-['DM_Serif_Text'] leading-none"
                aria-label="404"
            >
                <span className="text-[110px]">4</span>
                <CoffeeCup className="w-28 h-28 mb-1 devbean-float" />
                <span className="text-[110px]">4</span>
            </div>

            <h1 className="text-white text-[30px] font-['DM_Serif_Text']">
                Page Not Found
            </h1>

            <p className="text-[#D7C6B9] text-base font-['DM_Serif_Text'] max-w-md">
                Sorry, we couldn't find the page you're looking for. <br />
                {canGoBack
                    ? 'Please go back or return to our home page.'
                    : 'Please return to our home page.'}
            </p>

            <div className="flex items-center gap-4 mt-2">
                {canGoBack && (
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-6 py-3 rounded bg-[#FFB74D] text-black text-sm font-['DM_Serif_Text'] font-bold cursor-pointer transition-all duration-400 hover:bg-[#ffa726]"
                    >
                        <FaArrowLeft size={16} />
                        Go Back
                    </button>
                )}

                <Link
                    to="/"
                    className="px-6 py-3 rounded border border-[#FFB74D] text-[#FFB74D] text-sm font-['DM_Serif_Text'] font-bold transition-all duration-400 hover:bg-[#FFB74D] hover:text-black"
                >
                    Home
                </Link>
            </div>
        </main>
    )
}