import React from 'react';
import { motion } from 'framer-motion';
import styles from '../sections/Hero.module.css';

// Import local images for marquee
import img1 from '../assets/img_1.png';
import img2 from '../assets/img_2.png';
import img3 from '../assets/img_3.png';
import img4 from '../assets/img_4.png';
import img5 from '../assets/img_5.png';
import img6 from '../assets/img_6.png';

const images = [img1, img2, img3, img4, img5, img6];

const HeroMarquee = () => {
    // Duplicate the array to ensure seamless loop
    const marqueeImages = [...images, ...images, ...images];

    return (
        <div className={styles.marqueeContainer}>
            <div className={styles.marqueeFadeLeft} />
            <motion.div
                className={styles.marqueeTrack}
                animate={{ x: [0, "-33.33%"] }} // Scroll 1/3 of total width (one full set)
                transition={{
                    repeat: Infinity,
                    duration: 30,
                    ease: "linear",
                }}
            >
                {marqueeImages.map((src, index) => (
                    <div key={index} className={styles.marqueeItem}>
                        <img src={src} alt={`Partner ${index + 1}`} />
                    </div>
                ))}
            </motion.div>
            <div className={styles.marqueeFadeRight} />
        </div>
    );
};

export default HeroMarquee;
