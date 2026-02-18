import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import styles from './Work.module.css';

import portfolio1 from '../assets/portfolio_1.webp';
import portfolio2 from '../assets/portfolio_2.webp';
import portfolio3 from '../assets/portfolio_3.webp';
import portfolio4 from '../assets/portfolio_4.webp';
import portfolio5 from '../assets/portfolio_5.webp';
import portfolio6 from '../assets/portfolio_6.webp';
import portfolio7 from '../assets/portfolio_7.webp';
import portfolio8 from '../assets/portfolio_8.webp';
import portfolio9 from '../assets/portfolio_9.webp';

const projects = [
    {
        title: "Banking App Design",
        category: "UI/UX Design",
        image: portfolio1,
        link: "https://dribbble.com/shots/15510426-Banking-App-Design"
    },
    {
        title: "Pocket Game | Web Design",
        category: "Web Design",
        image: portfolio2,
        link: "https://dribbble.com/shots/15468042-Pocket-Game-Web-Design"
    },
    {
        title: "Museum Gallery 634",
        category: "App Design",
        image: portfolio3,
        link: "https://dribbble.com/shots/15334906-Museum-Gallery-634"
    },
    {
        title: "Event Mobile app",
        category: "Mobile App",
        image: portfolio4,
        link: "https://dribbble.com/shots/15253499-Event-Mobile-app"
    },
    {
        title: "Travel Dashboard",
        category: "Dashboard Design",
        image: portfolio5,
        link: "https://dribbble.com/BhanuPratap"
    },
    {
        title: "E-commerce Platform",
        category: "Web Design",
        image: portfolio6,
        link: "https://dribbble.com/BhanuPratap"
    },
    {
        title: "Fitness Tracker App",
        category: "Mobile App",
        image: portfolio7,
        link: "https://dribbble.com/BhanuPratap"
    },
    {
        title: "Smart Home Controller",
        category: "IoT Interface",
        image: portfolio8,
        link: "https://dribbble.com/BhanuPratap"
    },
    {
        title: "Finance Portfolio",
        category: "Web Design",
        image: portfolio9,
        link: "https://dribbble.com/BhanuPratap"
    }
];

const Work = () => {
    return (
        <section id="work" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <span className={styles.label}>Portfolio</span>
                            <h2 className={styles.headline} style={{ marginBottom: 0 }}>Selected Work</h2>
                        </div>
                        <Button href="https://dribbble.com/BhanuPratap" variant="secondary" className={styles.viewAllBtn}>
                            View All <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                        </Button>
                    </div>

                </motion.div>
            </div>

            <div className={styles.scrollContainer}>
                <div className={styles.track}>
                    {/* Original Set */}
                    {projects.map((project, index) => (
                        <motion.a
                            key={`original-${index}`}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.card}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                                zIndex: 10,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={project.image} alt={project.title} className={styles.image} />
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.title}>
                                    {project.title} <span style={{ opacity: 0.6, fontWeight: 300 }}>| {project.category}</span>
                                </h3>
                                <p className={styles.subtitle}>Concept Design • Portfolio</p>
                            </div>
                        </motion.a>
                    ))}

                    {/* Duplicate Set for Loop */}
                    {projects.map((project, index) => (
                        <motion.a
                            key={`duplicate-${index}`}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.card}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                                zIndex: 10,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={project.image} alt={project.title} className={styles.image} />
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.title}>
                                    {project.title} <span style={{ opacity: 0.6, fontWeight: 300 }}>| {project.category}</span>
                                </h3>
                                <p className={styles.subtitle}>Concept Design • Portfolio</p>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
