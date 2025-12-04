import { motion } from "framer-motion";

export default function Skills() {
    const skills = [
        "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
        "Git", "Tailwind", "MongoDB", "GraphQL", "Express", "Python", "Django",
        "Framer Motion",
    ];

    // Parent animation (controls stagger)
    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    // Each skill animation
    const item = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: "easeOut" }
        },
    };

    return (
        <section id="skills" className="mt-20 flex flex-col items-center py-20">

            {/* Heading Animation */}
            <motion.h2
                className="text-3xl font-semibold mb-10 text-gray-900 dark:text-white"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                My Skills
            </motion.h2>

            {/* Skills Container with Stagger */}
            <motion.div
                className="flex flex-wrap justify-center gap-4 max-w-3xl"
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {skills.map((skill) => (
                    <motion.span
                        key={skill}
                        variants={item}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                        className="px-5 py-2 border border-gray-300 dark:border-gray-700 
                        rounded-xl text-gray-700 dark:text-gray-300 text-sm 
                        hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
                    >
                        {skill}
                    </motion.span>
                ))}
            </motion.div>
        </section>
    );
}
