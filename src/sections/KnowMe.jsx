import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Instagram } from 'lucide-react';
import styles from './KnowMe.module.css';

import bhanu03 from '../assets/bhanu_03.png';
import bhanu04 from '../assets/bhanu_04.jpg';
import bhanu05 from '../assets/bhanu_05.jpg';

import sticker1 from '../assets/sticker_1.png';
import sticker2 from '../assets/sticker_2.png';

// Personal photos
const photos = [
    { src: bhanu03, rotate: -6, x: 0, title: 'Kashmir' },
    { src: bhanu04, rotate: 0, x: 0, title: 'Jaisalmer' },
    { src: bhanu05, rotate: 6, x: 0, title: 'Delhi Outing' },
];

const PolaroidCard = ({ photo, index }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    // Each card moves at a slightly different speed for parallax
    const yOffset = index % 2 === 0 ? 60 : -60;
    const y = useTransform(scrollYProgress, [0, 1], [yOffset, -yOffset]);

    return (
        <motion.div
            ref={ref}
            className={styles.polaroid}
            style={{
                rotate: photo.rotate,
                y,
                x: photo.x,
            }}
            initial="rest"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
                rest: { scale: 0.8, opacity: 0 },
                visible: {
                    scale: 1,
                    opacity: 1,
                    transition: { duration: 0.6, delay: index * 0.1 }
                },
                hover: {
                    scale: 1.05,
                    rotate: 0,
                    zIndex: 10,
                    transition: { duration: 0.3 }
                }
            }}
        >
            <div className={styles.polaroidImage}>
                <img src={photo.src} alt={photo.title} />
                <motion.div
                    className={styles.imageOverlay}
                    variants={{
                        rest: { opacity: 0, y: 10 },
                        hover: { opacity: 1, y: 0, transition: { duration: 0.3 } }
                    }}
                >
                    <span className={styles.locationText}>{photo.title}</span>
                </motion.div>
            </div>
        </motion.div>
    );
};

const KnowMe = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const headingY = useTransform(scrollYProgress, [0, 1], [40, -40]);

    return (
        <section ref={sectionRef} className={styles.section}>
            <div className={styles.container}>
                {/* Heading */}
                <motion.div className={styles.heading} style={{ y: headingY }}>
                    <motion.span
                        className={styles.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        About Me
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Know me <em>better</em>
                    </motion.h2>
                </motion.div>

                {/* Bio */}
                <motion.div
                    className={styles.bio}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p>
                        Hey! I’m <strong>Bhanu Pratap Singh</strong> — a Lead Product Designer with 9+ years of
                        crafting simple, scalable, and user-loved digital experiences. I turn complex ideas into
                        intuitive products where design meets real impact.
                    </p>
                    <p>
                        When I’m not designing, I’m traveling — finding inspiration in new places, cultures, and
                        everyday interactions.
                        <br />
                        <br />
                        <span className={styles.signature}>Designing journeys on screen and off. ✈️</span>
                    </p>
                </motion.div>

                {/* Photo Gallery */}
                <div className={styles.galleryLabel}>
                    <motion.a
                        href="https://instagram.com/whosmrsingh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.instagramLink}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                    >
                        <Instagram size={18} />
                        <span>@whosmrsingh</span>
                    </motion.a>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        Some photos from my life :)
                    </motion.p>
                </div>
                <div className={styles.gallery}>
                    {photos.map((photo, index) => (
                        <PolaroidCard key={index} photo={photo} index={index} />
                    ))}
                </div>

                {/* Stickers */}
                <motion.img
                    src={sticker1}
                    alt=""
                    className={styles.stickerLeft}
                    style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
                />
                <motion.img
                    src={sticker2}
                    alt=""
                    className={styles.stickerRight}
                    style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
                />
            </div>
        </section>
    );
};

export default KnowMe;
