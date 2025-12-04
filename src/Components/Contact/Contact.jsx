import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-20 px-6 max-w-3xl mx-auto"
        >
            {/* Heading Animation */}
            <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-center mb-6 text-gray-900 dark:text-white"
            >
                Contact Me
            </motion.h2>

            {/* Text Animation */}
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center text-gray-600 dark:text-gray-400 mb-10"
            >
                Please contact me directly at{" "}
                <a
                    href="mailto:minahilrehmat00@gmail.com"
                    className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300 transition"
                >
                    minahilrehmat00@gmail.com
                </a>{" "}
                or through this form.
            </motion.p>

            {/* Form Animation Wrapper */}
            <motion.form
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.25 }
                    }
                }}
                className="space-y-5"
            >
                {/* Email Field */}
                <motion.input
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.7 }}
                    type="email"
                    placeholder="Your email"
                    className="
                        w-full border border-gray-300 dark:border-gray-700 
                        bg-white dark:bg-gray-900 text-gray-900 dark:text-white 
                        p-3 rounded-lg focus:outline-none 
                        focus:ring-2 focus:ring-black dark:focus:ring-white 
                        transition
                    "
                />

                {/* Message Area */}
                <motion.textarea
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.7 }}
                    rows="5"
                    placeholder="Your message"
                    className="
                        w-full border border-gray-300 dark:border-gray-700 
                        bg-white dark:bg-gray-900 text-gray-900 dark:text-white 
                        p-3 rounded-lg focus:outline-none 
                        focus:ring-2 focus:ring-black dark:focus:ring-white 
                        transition
                    "
                ></motion.textarea>

                {/* Button */}
                <motion.button
                    variants={{
                        hidden: { opacity: 0, scale: 0.9 },
                        visible: { opacity: 1, scale: 1 }
                    }}
                    transition={{ duration: 0.7 }}
                    className="
                        px-6 py-2 bg-black dark:bg-white 
                        text-white dark:text-black 
                        rounded-lg shadow-md
                        hover:bg-gray-900 dark:hover:bg-gray-200
                        hover:scale-105 transition-all duration-300
                    "
                >
                    Submit
                </motion.button>
            </motion.form>
        </section>
    );
}
