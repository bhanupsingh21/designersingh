import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>About Me</span>
                    <h2 className={styles.headline}>A little bit about me</h2>

                    <div className={styles.grid}>
                        {/* Stats */}
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <h3 className={styles.statNumber}>9+ Years</h3>
                                <span className={styles.statLabel}>Years of Experience</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statNumber}>100+</span>
                                <span className={styles.statLabel}>Projects Completed</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statNumber}>15+</span>
                                <span className={styles.statLabel}>Happy Clients</span>
                            </div>
                        </div>

                        {/* Bio */}
                        <div className={styles.bio}>
                            <p>
                                I'm a Lead Product Designer with over 9 years of experience crafting
                                digital products that are both beautiful and functional. My work spans
                                mobile apps, web platforms, and design systems.
                            </p>
                            <p>
                                I've worked with companies like <strong>Hungama Digital Media</strong>,
                                <strong> Inficare</strong>, and various startups, helping them build
                                products that users love.
                            </p>
                            <p>
                                When I'm not designing, I'm exploring new design trends, contributing
                                to the design community on Dribbble, and mentoring aspiring designers.
                            </p>

                            <div className={styles.details}>
                                <div className={styles.detail}>
                                    <span className={styles.detailLabel}>Location</span>
                                    <span className={styles.detailValue}>India</span>
                                </div>
                                <div className={styles.detail}>
                                    <span className={styles.detailLabel}>Languages</span>
                                    <span className={styles.detailValue}>Hindi, English</span>
                                </div>
                                <div className={styles.detail}>
                                    <span className={styles.detailLabel}>Education</span>
                                    <span className={styles.detailValue}>B.Tech, Computer Science</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
