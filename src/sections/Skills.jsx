import React from 'react';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const skillCategories = [
    {
        title: "Product & UX",
        skills: ["Product Strategy", "User Experience Design", "Interaction Design", "Information Architecture", "User Research", "Competitor Analysis"]
    },
    {
        title: "Design Systems & UI",
        skills: ["Design Systems", "Visual Design & Branding", "Responsive & Adaptive Design", "Cross-platform UX (Mobile, Web, TV, CarPlay)"]
    },
    {
        title: "Tools",
        skills: ["Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Lottie", "Balsamiq"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>Expertise</span>
                    <h2 className={styles.headline}>Skills & Tools</h2>

                    <div className={styles.grid}>
                        {skillCategories.map((category, idx) => (
                            <motion.div
                                key={idx}
                                className={styles.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <h3 className={styles.categoryTitle}>{category.title}</h3>
                                <div className={styles.skillList}>
                                    {category.skills.map((skill, sIdx) => (
                                        <span key={sIdx} className={styles.skillTag}>{skill}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
