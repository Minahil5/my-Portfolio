import { FiLinkedin, FiGithub, FiTwitter } from "react-icons/fi";
import { FaWordpress } from "react-icons/fa";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
    const { darkMode } = useTheme();

    return (
        <section
            id="home"
            className="
            relative text-center pt-32 pb-20 px-6 min-h-[90vh]
            flex flex-col justify-center items-center
            transition-all duration-500
            bg-gradient-to-br from-purple-200 via-pink-100 to-white
            dark:from-[#050505] dark:via-[#0d0d0d] dark:to-black
        ">
            {/* Avatar Animation */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="flex justify-center"
            >
                <div className="rounded-full border-4 border-white/80 shadow-xl p-1 dark:border-gray-300/40">
                    <img
                        src="/src/assets/dp.png"
                        alt="Profile"
                        className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover"
                    />
                </div>
            </motion.div>

            {/* Heading Animation */}
            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="
                mt-8 text-4xl md:text-5xl lg:text-6xl font-black
                text-gray-900 dark:text-white leading-tight tracking-tight
            "
            >
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 text-transparent bg-clip-text">
                    Minahil Zaheer
                </span>
                <br />

                {/* Profession Animation */}
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-2xl md:text-3xl lg:text-4xl mt-3 block font-semibold 
                        text-gray-800 dark:text-gray-300 italic tracking-wide"
                >
                    MERN Stack Developer
                </motion.span>
            </motion.h1>

            {/* Paragraph Animation */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 1 }}
                className="mt-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
            >
                I specialize in Web & Mobile App Development and love turning creative ideas
                into modern, high-quality digital products.
            </motion.p>

            {/* Buttons Animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.6, type: "spring" }}
                className="mt-10 flex flex-col sm:flex-row justify-center gap-6"
            >
                <button className="px-8 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold shadow-lg transition hover:scale-105">
                    Contact me →
                </button>

                <button className="px-8 py-3 rounded-full border-2 border-black dark:border-white text-black dark:text-white font-semibold hover:scale-105 transition">
                    Download CV ⬇
                </button>
            </motion.div>

            {/* Social Icons Animation */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="mt-12 flex justify-center gap-6 text-gray-900 dark:text-white text-3xl"
            >
                <motion.a whileHover={{ scale: 1.2 }} className="transition cursor-pointer">
                    <FiLinkedin />
                </motion.a>

                <motion.a whileHover={{ scale: 1.2 }} className="transition cursor-pointer">
                    <FiGithub />
                </motion.a>

                <motion.a whileHover={{ scale: 1.2 }} className="transition cursor-pointer">
                    <FiTwitter />
                </motion.a>

                <motion.a whileHover={{ scale: 1.2 }} className="transition cursor-pointer">
                    <FaWordpress />
                </motion.a>
            </motion.div>
        </section>
    );
}
