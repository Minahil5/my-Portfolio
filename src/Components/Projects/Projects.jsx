import { FaGithub } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Projects() {

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="projects" className="py-20 px-6">

            <motion.h2
                className="text-3xl md:text-4xl font-bold text-center mb-12 text-black"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                My Projects
            </motion.h2>

            <motion.div
                className="space-y-10 max-w-3xl mx-auto"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.15 }}
            >

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        RCA Tool - Grafana Plugin
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        Developed a Grafana plugin for Root Cause Analysis, designed to identify anomalies
                        and service disruptions. Helps engineers quickly trace and resolve issues.
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">REACT</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">GRAFANA</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">TYPESCRIPT</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">GOLANG</span>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        Zendash - Global Admin Dashboard
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        Built a Global Admin Dashboard during my internship at Zenduty...
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">REACT</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">NEXTJS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">TAILWINDCSS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">GRAPHQL</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">APOLLO</span>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        Devcord
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        A full stack django application for developers to build community...
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4 mb-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">DJANGO</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">PYTHON</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">SQLITE</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">HTML</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">CSS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">JAVASCRIPT</span>
                    </div>

                    <div className="flex items-center gap-6 mt-5">
                        <a href="#" className="flex items-center gap-2 text-gray-800 hover:text-black">
                            <FaGithub size={20} /> Github
                        </a>

                        <a href="#" className="flex items-center gap-2 text-gray-800 hover:text-black">
                            <FiGlobe size={20} /> Demo
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">ZepEats</h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        Inspired by Uber Eats, built a food delivery application keeping in mind simplicity...
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">REACT</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">NEXTJS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">TAILWINDCSS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">GRAPHQL</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">APOLLO</span>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        Cryptomedia - Cryptocurrency Tracker
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        A React-based CryptoCurrencies tracker using CoinGecko API...
                    </p>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        Mereko App Concept Design
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        Designed a concept app as part of my Google UX Design course.
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">FIGMA</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">UX RESEARCH</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">USABILITY STUDY</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">UI DESIGN</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">PROTOTYPING</span>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200"
                >
                    <h3 className="text-2xl font-semibold text-black mb-3">
                        Kanboard - Kanban Board
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        A Notion-like Kanban board using ReactJS & React Beautiful DnD.
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">REACT</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">NEXTJS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">TAILWINDCSS</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">GRAPHQL</span>
                        <span className="px-3 py-1 bg-gray-900 text-white text-sm rounded-full">APOLLO</span>
                    </div>
                </motion.div>

            </motion.div>
        </section>
    );
}
