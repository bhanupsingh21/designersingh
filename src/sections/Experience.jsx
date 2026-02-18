import React from 'react';
import { motion } from 'framer-motion';
import styles from './Experience.module.css';

const experiences = [
    {
        role: "Assistant Art Director",
        company: "Hungama Digital Media",
        location: "Noida",
        period: "March 2022 – Present",
        desc: [
            "Leading product design for mobile, TV, CarPlay, and web platforms.",
            "Directed the Hungama V10 redesign, improving UX consistency and visual scalability.",
            "Created and implemented centralized design systems to streamline cross-team collaboration.",
            "Defined UX strategy aligned with product, business, and engineering goals."
        ]
    },
    {
        role: "Team Lead",
        company: "RipenApps Technologies",
        location: "Noida",
        period: "July 2020 – March 2022",
        desc: [
            "Led a team delivering 60+ mobile & web product designs across industries.",
            "Owned client communication, requirement translation, and UX direction.",
            "Ensured adherence to Human Interface Guidelines & platform best practices."
        ]
    },
    {
        role: "Senior UI/UX Designer",
        company: "Techgropse Pvt. Ltd.",
        location: "Noida",
        period: "Aug 2018 – July 2020",
        desc: [
            "Designed scalable UX solutions for mobile and web products.",
            "Led end-to-end design for key client applications."
        ]
    },
    {
        role: "UI Designer",
        company: "Inficare Technologies",
        location: "Noida",
        period: "Aug 2016 – Aug 2018",
        desc: [
            "Designed Museum Anywhere mobile & web platform.",
            "Delivered pixel-perfect UI aligned with user and business needs."
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>History</span>
                    <h2 className={styles.headline}>Experience</h2>

                    <div className={styles.timeline}>
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className={styles.item}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className={styles.period}>{exp.period}</div>
                                <div className={styles.content}>
                                    <h3 className={styles.role}>{exp.role}</h3>
                                    <div className={styles.company}>{exp.company} • {exp.location}</div>
                                    <ul className={styles.list}>
                                        {exp.desc.map((d, i) => (
                                            <li key={i}>{d}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
