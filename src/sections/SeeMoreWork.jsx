import React, { useRef } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
} from 'framer-motion';
import styles from './SeeMoreWork.module.css';

// Local portfolio images
import p1 from '../assets/portfolio_1.webp';
import p2 from '../assets/portfolio_2.webp';
import p3 from '../assets/portfolio_3.webp';
import p4 from '../assets/portfolio_4.webp';
import p5 from '../assets/portfolio_5.webp';
import p6 from '../assets/portfolio_6.webp';
import p7 from '../assets/portfolio_7.webp';
import p8 from '../assets/portfolio_8.webp';
import p9 from '../assets/portfolio_9.webp';

// Cards: 4x larger widths, no titles
// We'll scale them down to 0.75 (300% relative to 400% base) after the explosion
const CARDS = [
    { src: p1, finalX: '-38vw', finalY: '-28vh', finalRotate: -7, width: '880px', zIndex: 3 },
    { src: p2, finalX: '38vw', finalY: '-24vh', finalRotate: 6, width: '800px', zIndex: 3 },
    { src: p3, finalX: '-36vw', finalY: '26vh', finalRotate: 5, width: '840px', zIndex: 3 },
    { src: p4, finalX: '36vw', finalY: '28vh', finalRotate: -5, width: '860px', zIndex: 3 },
    { src: p5, finalX: '-46vw', finalY: '-4vh', finalRotate: 9, width: '700px', zIndex: 2 },
    { src: p6, finalX: '46vw', finalY: '2vh', finalRotate: -8, width: '740px', zIndex: 2 },
    { src: p7, finalX: '-18vw', finalY: '32vh', finalRotate: -4, width: '640px', zIndex: 2 },
    { src: p8, finalX: '18vw', finalY: '30vh', finalRotate: 7, width: '660px', zIndex: 2 },
    { src: p9, finalX: '10vw', finalY: '-34vh', finalRotate: -10, width: '620px', zIndex: 2 },
];

const FloatingCard = ({ card, scrollYProgress }) => {
    // 1. Explosion Phase (0 -> 0.4): Cards fly out to final positions
    // 2. Shrink Phase (0.4 -> 1.0): Cards scale down to ~75% of their size (300% effective)

    const rawX = useTransform(scrollYProgress, [0, 0.4], ['0vw', card.finalX]);
    const rawY = useTransform(scrollYProgress, [0, 0.4], ['0vh', card.finalY]);
    const rotate = useTransform(scrollYProgress, [0, 0.4], [0, card.finalRotate]);

    // Scale logic:
    // 0 -> 0.1:        0.8 scale (stacked)
    // 0.1 -> 0.4:      1.0 scale (full explosion / 400% size)
    // 0.4 -> 1.0:      0.75 scale (shrink to 300% size)
    const scale = useTransform(scrollYProgress, [0, 0.1, 0.4, 1], [0.8, 1, 0.75]);

    // Opacity: Fade in quickly, stay visible
    const opacity = useTransform(scrollYProgress, [0, 0.05, 0.9, 1], [0.85, 1, 1, 0]);

    const x = useSpring(rawX, { stiffness: 80, damping: 20 });
    const y = useSpring(rawY, { stiffness: 80, damping: 20 });

    return (
        <motion.div
            className={styles.card}
            style={{ x, y, rotate, scale, opacity, zIndex: card.zIndex, width: card.width }}
            whileHover={{
                scale: 1.05, // relative to current scale
                rotate: 0,
                zIndex: 30,
                transition: { duration: 0.25, ease: 'easeOut' },
            }}
        >
            <div className={styles.cardInner}>
                <img src={card.src} alt="portfolio" className={styles.cardImg} />
            </div>
        </motion.div>
    );
};

const SeeMoreWork = () => {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end'],
    });

    const headingOpacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0]);
    const headingScale = useTransform(scrollYProgress, [0, 0.12], [0.9, 1]);

    return (
        <div ref={sectionRef} className={styles.outerWrapper}>
            <div className={styles.stickyInner}>
                <div className={styles.glowTL} />
                <div className={styles.glowBR} />

                <div className={styles.cardsLayer}>
                    {CARDS.map((card, i) => (
                        <FloatingCard key={i} card={card} scrollYProgress={scrollYProgress} />
                    ))}
                </div>

                <motion.div
                    className={styles.center}
                    style={{ opacity: headingOpacity, scale: headingScale }}
                >
                    <span className={styles.label}>Blood, sweat &amp; sleeps were sacrificed</span>
                    <h2 className={styles.heading}>
                        SEE MORE
                        <br />
                        WORK
                    </h2>
                    <a
                        href="https://dribbble.com/BhanuPratap"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cta}
                    >
                        View on Dribbble →
                    </a>
                </motion.div>
            </div>
        </div>
    );
};

export default SeeMoreWork;
