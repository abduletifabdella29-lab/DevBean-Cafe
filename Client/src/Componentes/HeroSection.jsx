import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiX } from "react-icons/hi";
import { RiMenu3Fill } from "react-icons/ri";
import banner from "../assets/Images/banner.png";
import { useAuth } from "../context/AuthContext.jsx";
import logo from "../assets/Icons/logo 1.png";

const navLinks = [
    { label: "HOME", to: "/" },
    { label: "SHOP", to: "/shop" },
    { label: "MENU", to: "/menu" },
    { label: "CART", to: "/cart" },
    { label: "ORDERS", to: "/orders" },
    { label: "PROFILE", to: "/profile" },
];

const baseClass =
    "text-[16px] text-[#C3C3C6] font-['Averia_Serif_Libre'] relative inline-block transition-all duration-300 ease-in-out hover:text-[#FFB74D] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#FFB74D] after:transition-all after:duration-300 after:ease-in-out hover:after:w-full";

const getLinkClass = ({ isActive }) =>
    `${baseClass} ${isActive ? "text-[#FFB74D] after:w-full" : "text-[#C3C3C6] after:w-0"}`;

const logoutButtonClass =
    "border border-red-600 rounded-full w-[100px] py-2 text-center text-red-600 text-[13px] font-serif tracking-wide bg-transparent hover:bg-red-600 hover:text-white hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all duration-300 ease-in-out cursor-pointer";

const loginButtonClass =
    "border border-[#FFB74D] rounded-full w-[100px] py-2 text-center text-[#FFB74D] text-[13px] font-serif tracking-wide bg-transparent hover:bg-[#FFB74D] hover:text-black hover:shadow-[0_0_15px_rgba(255,183,77,0.4)] transition-all duration-300 ease-in-out cursor-pointer";
    
function HeroSection() {
    const [menuOpen, setMenuOpen] = useState(false);

    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
        } finally {
            setMenuOpen(false);
            navigate("/login");
        }
    }

    const authButton = loading ? null : user ? (
        <button
            type="button"
            onClick={handleLogout}
            className={logoutButtonClass}
        >
            LOGOUT
        </button>
    ) : (
        <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className={loginButtonClass}
        >
            LOGIN
        </Link>
    );

    return (
        <div
            style={{
                backgroundImage: `url(${banner})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
            }}
        >
            <div className="px-4 sm:px-8 lg:px-20 py-2 flex items-center justify-between relative">
                <Link to="/">
                    <img
                        src={logo}
                        style={{ width: "56px", height: "56px" }}
                        alt="Logo"
                    />
                </Link>

                {/* Desktop nav */}
                <div className="hidden lg:flex md:flex space-x-4 ml-auto justify-between items-center gap-4">
                    {navLinks.map(({ label, to }) => (
                        <NavLink
                            key={label}
                            to={to}
                            end={to === "/"}
                            className={getLinkClass}
                        >
                            {label}
                        </NavLink>
                    ))}

                    {authButton}
                </div>

                {/* Hamburger button (mobile) */}
                <button
                    type="button"
                    className="lg:hidden md:hidden ml-auto cursor-pointer"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    {menuOpen ? (
                        <HiX size={28} color="#C3C3C6" />
                    ) : (
                        <RiMenu3Fill size={28} color="#C3C3C6" />
                    )}
                </button>

               {/* Mobile dropdown menu */}
                <div
                    className={`lg:hidden md:hidden absolute top-full left-0 w-full bg-black/80 backdrop-blur-sm flex flex-col items-center gap-6 py-12 transition-all duration-300 ease-in-out z-50 ${
                        menuOpen
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
                >
                    {navLinks.map(({ label, to }) => (
                        <NavLink
                            key={label}
                            to={to}
                            end={to === "/"}
                            className={getLinkClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            {label}
                        </NavLink>
                    ))}

                    {authButton}
                </div>
            </div>

            {/* hero content */}
            <div className="pt-12 sm:pt-20 lg:pt-25.75 px-6 sm:px-10 lg:ml-20">
                <h2 className="text-white text-4xl sm:text-5xl lg:text-[54px] font-['DM_Serif_Display']">
                    Dev<span className="text-[#8B6B5E]">Bean</span>
                </h2>

                <p className="text-[#D7C6B9] text-lg sm:text-[20px] font-['Averia_Serif_Libre'] mt-1">
                    Every Bean, Every Bite, Made to Delight.
                </p>

                <p className="text-[#D7C6B9] text-xl sm:text-[24px] font-['Averia_Serif_Libre'] mt-4 leading-[1.3] max-w-xl">
                    Discover the taste of home with our handcrafted pastries, artisan breads, and freshly brewed coffee. Order online or visit us to experience the magic.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
                    <button className="bg-[#FFB74D] text-black rounded-full text-[16px] font-['Averia_Serif_Libre'] hover:bg-[#6F4E37] hover:text-white transition-all duration-300 ease-in-out px-8 py-3.5">
                        Order Now
                    </button>

                    <button className="bg-transparent border-2 border-[#E3983E] text-[#E3983E] rounded-full text-[16px] font-['Averia_Serif_Libre'] hover:bg-[#6F4E37] hover:text-white hover:border-[#6F4E37] transition-all duration-300 ease-in-out px-8 py-3.5">
                        Explore Menu
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;