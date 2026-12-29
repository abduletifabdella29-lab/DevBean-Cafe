import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchCategories, fetchProducts } from '../../api/productApi.js'
import StatusView from '../../Componentes/StatusView.jsx'

export default function Shop() {
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [active, setActive] = useState('All')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Load the products and the categories together when the page opens
    useEffect(() => {
        let ignore = false

        async function load() {
            try {
                const [productsData, categoriesData] = await Promise.all([
                    fetchProducts(),
                    fetchCategories(),
                ])

                if (!ignore) {
                    setProducts(productsData)
                    setCategories(categoriesData)
                }
            } catch (err) {
                if (!ignore) setError(err.message)
            } finally {
                if (!ignore) setLoading(false)
            }
        }

        load()

        return () => {
            ignore = true
        }
    }, [])

    // "All" is only a filter, it is not stored in the database
    const allCategories = [{ name: 'All', icon: '🍽️' }, ...categories]

    const filtered =
        active === 'All' ? products : products.filter((p) => p.category === active)

    if (loading) {
    return (
        <StatusView
            variant="loading"
            title="Brewing your products..."
            message="Fresh pastries and drinks are on their way."
        />
        )
    }

    if (error) {
    return (
        <StatusView
            variant="error"
            title="Oops, the coffee spilled"
            message="We could not load the products. Please check your connection and try again."
            detail={error}
        >
            <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-2 px-6 py-3 rounded bg-[#FFB74D] text-black text-sm font-['DM_Serif_Text'] font-bold cursor-pointer transition-all duration-300 hover:bg-[#ffa726]"
            >
                Try again
            </button>
        </StatusView>
        )
    }

    return (
        <main className="px-12 py-4 min-h-[85vh]">
            {/* ---------- Category pills ---------- */}
            <div className="flex justify-center flex-wrap gap-3 mb-8">
                {allCategories.map((cat) => (
                    <button
                        key={cat.name}
                        onClick={() => setActive(cat.name)}
                        className={`px-4 py-2 rounded-full text-center text-[18px] font-semibold font-['DM_Serif_Text'] transition ${active === cat.name
                            ? 'bg-[#FFB74D] text-black'
                            : 'bg-[#E8DDD3] text-black hover:bg-[#FFB74D] duration-300'
                            }`}
                    >
                        <span className="mr-1">{cat.icon}</span>
                        {cat.name}
                    </button>
                ))}
            </div>

            {filtered.length === 0 && (
                <StatusView
                    variant="empty"
                    fullPage={false}
                    title="No products found"
                    message="We do not have anything in this category yet."
                >
                    <button
                        type="button"
                        onClick={() => setActive('All')}
                        className="mt-2 px-6 py-3 rounded border border-[#FFB74D] text-[#FFB74D] text-sm font-['DM_Serif_Text'] font-bold cursor-pointer transition-all duration-300 hover:bg-[#FFB74D] hover:text-black"
                    >
                        Show all products
                    </button>
                </StatusView>
            )}

            {/* ---------- Product grid ---------- */}
            <div
                key={active}
                className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
                {filtered.map((p, index) => (
                    <div
                        key={p.id}
                        style={{ animationDelay: `${index * 60}ms` }}
                        className="devbean-fade-up bg-[#3B2420] p-2 rounded-md flex flex-col"
                    >
                        {/* image */}
                        <div className="w-full h-32.5 bg-[#5a3a34] rounded overflow-hidden flex items-center justify-center text-[#C3C3C6] text-xs">
                            {p.image ? (
                                <img
                                    src={`/images/products/${p.image}`}
                                    alt={p.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                'image'
                            )}
                        </div>

                        <div className="flex">
                            <h3 className="text-white text-[20px] font-['DM_Serif_Text'] font-bold mt-3">
                                {p.name}
                            </h3>
                            <p className="text-[#FFB74D] text-[14px] mt-4 ml-auto">
                                ★ {Number(p.averageRating).toFixed(1)}
                            </p>
                        </div>

                        <p className="text-[#D7C6B9] text-xs font-['DM_Serif_Text'] mt-1">
                            {p.description}
                        </p>
                        <p className="text-[#D7C6B9] text-[14px] font-['Averia_Serif_Libre'] mt-2">
                            ₹ {p.price}
                        </p>

                        <div className="flex gap-1.5">
                            <button
                                className="w-full mt-3 py-1.5 bg-[#FFB74D] text-black text-[13px] font-['Averia_Serif_Libre'] font-bold rounded cursor-pointer transition-all duration-300 hover:bg-[#ffa726]">
                                Add to Cart
                            </button>

                            <Link to={`/product/${p.id}`}
                                className="w-full mt-3 py-1.5 bg-[#FFB74D] text-black text-[13px] font-['Averia_Serif_Libre'] font-bold rounded cursor-pointer transition-all duration-300 hover:bg-[#ffa726] text-center">
                                Detail
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}