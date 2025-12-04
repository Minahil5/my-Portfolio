import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
    const { darkMode, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = ["Home", "About", "Projects", "Skills", "Blog", "Experience", "Contact"];

    return (
        <nav className="flex justify-between items-center px-6 md:px-10 py-4 
            bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full shadow-lg 
            w-[90vw] mx-auto mt-6 border border-white/40 dark:border-gray-700 
            sticky top-6 z-50 transition-all">

            {/* LOGO */}
            <div className="text-3xl font-extrabold text-black dark:text-white tracking-wider">
                M
            </div>

            {/* DESKTOP MENU */}
            <ul className="hidden md:flex gap-6 font-medium text-black dark:text-white">
                {navItems.map((item) => (
                    <li
                        key={item}
                        className="cursor-pointer px-4 py-1 rounded-full hover:bg-white/70 
                        hover:text-black dark:hover:bg-gray-800 dark:hover:text-white 
                        hover:shadow-md transition"
                    >
                        <a href={`#${item.toLowerCase()}`}>{item}</a>
                    </li>
                ))}
            </ul>

            {/* RIGHT SIDE ICONS (THEME + MOBILE MENU) */}
            <div className="flex items-center gap-4">

                {/* Dark / Light Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-white/70 dark:bg-gray-800/70 
                    text-black dark:text-white shadow hover:scale-105 
                    border border-gray-300 dark:border-gray-700 transition"
                >
                    {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
                </button>

                {/* MOBILE MENU BUTTON */}
                <button
                    className="md:hidden text-2xl text-black dark:text-white"
                    onClick={toggleMenu}
                >
                    {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
                </button>
            </div>

            {/* MOBILE MENU DROPDOWN */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full mt-4 bg-white/90 dark:bg-black/90 
                    backdrop-blur-md rounded-2xl shadow-xl p-6 flex flex-col items-center 
                    gap-4 md:hidden border border-gray-200 dark:border-gray-800 transition">

                    {navItems.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-lg font-medium text-black dark:text-white 
                            hover:text-blue-500 dark:hover:text-blue-400 transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
