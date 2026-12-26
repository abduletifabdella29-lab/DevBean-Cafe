// The DevBean coffee cup (inline SVG so it can be animated with CSS)
export function CoffeeCup({ steam = true, className = '' }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            {steam && (
                <g stroke="#D7C6B9" strokeWidth="3" strokeLinecap="round">
                    <path className="devbean-steam" d="M45 38 C40 30 50 26 45 18" />
                    <path
                        className="devbean-steam"
                        style={{ animationDelay: '0.4s' }}
                        d="M60 38 C55 30 65 26 60 16"
                    />
                    <path
                        className="devbean-steam"
                        style={{ animationDelay: '0.8s' }}
                        d="M75 38 C70 30 80 26 75 18"
                    />
                </g>
            )}

            {/* handle */}
            <path
                d="M88 54 C106 54 106 78 86 78"
                stroke="#FFB74D"
                strokeWidth="6"
                strokeLinecap="round"
            />
            {/* cup */}
            <path
                d="M32 48 H88 V70 C88 86 76 96 60 96 C44 96 32 86 32 70 Z"
                fill="#FFB74D"
            />
            {/* coffee surface */}
            <ellipse cx="60" cy="48" rx="28" ry="5" fill="#6F4E37" />
            {/* saucer */}
            <ellipse cx="60" cy="101" rx="42" ry="7" fill="#3B2420" />
            <ellipse cx="60" cy="99" rx="38" ry="5" fill="#8B6B5E" />
        </svg>
    )
}

const variants = {
    loading: { cupClass: 'devbean-float', steam: true },
    error: { cupClass: 'devbean-shake grayscale', steam: false },
    empty: { cupClass: 'devbean-bob', steam: false },
}

export default function StatusView({
    variant = 'loading',
    title,
    message,
    detail,
    fullPage = true,
    children,
}) {
    const { cupClass, steam } = variants[variant]
    const Wrapper = fullPage ? 'main' : 'div'

    return (
        <Wrapper
            role={variant === 'error' ? 'alert' : 'status'}
            className={`flex flex-col items-center justify-center gap-3 px-6 text-center devbean-fade-up ${
                fullPage ? 'min-h-[85vh]' : 'py-12'
            }`}
        >
            <CoffeeCup steam={steam} className={`w-28 h-28 ${cupClass}`} />

            <h2 className="text-white text-[24px] font-['DM_Serif_Text']">{title}</h2>

            {message && (
                <p className="text-[#D7C6B9] text-base font-['DM_Serif_Text'] max-w-md">
                    {message}
                </p>
            )}

            {detail && (
                <p className="text-[#8f8078] text-xs font-['DM_Serif_Text']">{detail}</p>
            )}

            {children}
        </Wrapper>
    )
}