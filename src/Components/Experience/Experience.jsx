import { motion } from "framer-motion";

export default function Experience() {
    const experiences = [
        {
            role: "Software Engineer",
            company: "Zenduty | Bengaluru, India",
            date: "2021 - Present",
            iconText: "SE",
            points: [
                "Collaborated with a team to build internal tools for incident monitoring and diagnosis, improving response times and reducing downtime.",
                "Developed frontend for data analysis using Prometheus, ElasticSearch, and GraphQL with ChartJS and NextJS.",
                "Built landing pages for products and tools, boosting engagement and visibility.",
                "Contributed to improving the flagship platform with better UX and features."
            ]
        },
        {
            role: "Co-Founder & Engineer",
            company: "Neoload | Bengaluru, India",
            date: "January 2022 – June 2022",
            iconText: "CF",
            points: [
                "Designed and built the frontend of the mobile application using React Native.",
                "Managed engineering efforts as part of the founding team.",
                "Planned and created high-quality product features.",
                "Used data-driven methods for task management."
            ]
        },
        {
            role: "Software Engineer Intern",
            company: "Kreativeusa | Jaipur, India",
            date: "April 2021 – June 2022",
            iconText: "IN",
            points: [
                "Collaborated with CTO to improve UI/UX of applications.",
                "Enhanced performance through optimized frontend designs.",
                "Delivered high-quality work consistently.",
                "Worked across teams for smooth development cycles."
            ]
        },
        {
            role: "Web Developer",
            company: "GullyBoy Organization | Remote",
            date: "September 2020 – February 2021",
            iconText: "GR",
            points: [
                "Built event websites, WordPress pages, and registration platforms.",
                "Improved UI design and structure for better user experience.",
                "Helped manage frontend for 200+ attendees.",
                "Created landing pages for multiple campaigns."
            ]
        },
        {
            role: "Freelance Web Developer",
            company: "Remote",
            date: "October 2020 – June 2022",
            iconText: "FD",
            points: [
                "Built custom websites for small businesses.",
                "Designed optimized UI/UX for clients.",
                "Created SEO-friendly landing pages.",
                "Worked with React, WordPress, JS, and TailwindCSS.",
                "Delivered projects on time and within budget."
            ]
        },
        {
            role: "Community Lead & Student Ambassador",
            company: "Microsoft",
            date: "September 2021 – July 2023",
            iconText: "MS",
            points: [
                "Organized workshops and events for students.",
                "Represented Microsoft in community-led initiatives.",
                "Helped students learn tech (Azure, JS, Python).",
                "Supported developers building projects.",
                "Strengthened developer community engagement."
            ]
        }
    ];

    // Variants
    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
    };

    const fadeLine = {
        hidden: { scaleY: 0 },
        visible: { scaleY: 1, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const popCircle = {
        hidden: { scale: 0 },
        visible: { scale: 1, transition: { type: "spring", stiffness: 200, damping: 12 } }
    };

    return (
        <section className="py-20 px-6">

            {/* Heading Animation */}
            <motion.h2
                className="text-3xl md:text-4xl font-bold text-center mb-16 text-black"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                My Experience
            </motion.h2>

            <div className="relative max-w-4xl mx-auto">

                {/* Timeline Center Line Animation */}
                <motion.div
                    className="absolute left-1/2 -translate-x-1/2 w-1 bg-gray-200 h-full origin-top"
                    variants={fadeLine}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                ></motion.div>

                <div className="space-y-20">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className={`relative flex ${index % 2 === 0 ? "justify-start" : "justify-end"
                                }`}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="w-[85%] md:w-[45%] bg-white border border-gray-200 shadow-sm rounded-xl p-6 md:p-8">
                                <h3 className="text-xl font-semibold text-black">{exp.role}</h3>
                                <p className="text-gray-600 text-sm mb-4">{exp.company}</p>

                                <ul className="text-gray-700 space-y-2 mb-2">
                                    {exp.points.map((point, i) => (
                                        <li key={i}>- {point}</li>
                                    ))}
                                </ul>

                                <p className="text-gray-500 text-sm mt-4">{exp.date}</p>
                            </div>

                            {/* Timeline circle animation */}
                            <motion.div
                                className="absolute left-1/2 -translate-x-1/2 -top-3"
                                variants={popCircle}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <div className="w-10 h-10 bg-white border border-gray-300 shadow rounded-full flex items-center justify-center text-black text-sm font-semibold">
                                    {exp.iconText}
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
