import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Instagram, Dribbble, Globe, MapPin, Phone } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <footer id="contact" className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h2 className={styles.title}>Let's Connect</h2>
                        <p className={styles.description}>
                            Open to new opportunities and collaborations. Feel free to reach out.
                        </p>

                        <div className={styles.contactDetails}>
                            <a href="mailto:prajapatibhanupratap252@gmail.com" className={styles.contactLink}>
                                <Mail size={20} /> prajapatibhanupratap252@gmail.com
                            </a>
                            <div className={styles.contactItem}>
                                <Phone size={20} /> +91 91310 74348
                            </div>
                            <div className={styles.contactItem}>
                                <MapPin size={20} /> Noida, India
                            </div>
                        </div>
                    </div>

                    <div className={styles.socials}>
                        <h3 className={styles.socialTitle}>Find me on</h3>
                        <div className={styles.socialLinks}>
                            <a href="https://linkedin.com/in/bhanupratap02" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                                <Linkedin size={24} />
                            </a>
                            <a href="https://dribbble.com/BhanuPratap" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                                <Dribbble size={24} />
                            </a>
                            <a href="https://behance.net/Bhanupratap_21" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
                                <Globe size={24} /> {/* Using Globe as generic web or Behance fallback icon if needed, though Lucide has no Behance */}
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.copyright}>
                    © {new Date().getFullYear()} Bhanu Pratap Singh. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Contact;
