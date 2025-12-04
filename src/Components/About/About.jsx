import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 md:py-28 px-6 max-w-4xl mx-auto">

            {/* Heading Animation */}
            <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white"
            >
                About Me
            </motion.h2>

            {/* Paragraphs (Stagger Animation) */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.3
                        }
                    }
                }}
                className="space-y-6 text-lg text-center text-gray-800 dark:text-gray-300"
            >

                {/* Each paragraph animated */}
                {[
                    "Hey there, I'm Minahil Zaheer, a MERN Stack Developer based in Pakistan.",
                    "I'm all about creating digital experiences that put humans first. Whether it's a slick UI or a powerful app, I focus on making technology simple, intuitive, and enjoyable.",
                    "I love building human-centric, seamless digital experiences. Over the years, I've worked on many projects that helped me grow as a full-stack developer.",
                    "I'm especially passionate about full-stack development — there's something amazing about building complete systems that work smoothly from end to end.",
                    "Want to work together or just chat? Feel free to reach out."
                ].map((text, index) => (
                    <motion.p
                        key={index}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.8 }}
                        className={index === 0 || index === 4
                            ? "font-semibold text-gray-900 dark:text-white"
                            : "leading-relaxed"
                        }
                    >
                        {text}
                    </motion.p>
                ))}

            </motion.div>
        </section>
    );
}
