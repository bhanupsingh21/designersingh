import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { ArrowDownLeft, Asterisk, Download, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import styles from './Hero.module.css';
import heroImage from '../assets/bhanu_01.png';
import HeroMarquee from '../components/HeroMarquee';
import resumePdf from '../assets/Bhanu_resume-Product_designer.pdf';

const Hero = () => {
  const [isHindi, setIsHindi] = useState(false);
  const heroRef = useRef(null);

  // Parallax Setup
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]); // Slow background
  const imageY = useTransform(scrollY, [0, 500], [0, 100]); // Medium image
  const textY = useTransform(scrollY, [0, 500], [0, 200]); // Fast text
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]); // Fade out text

  // Motion values for high-performance updates
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Derived mask for the grid background
  const gridMask = useMotionTemplate`radial-gradient(circle 250px at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`;

  // Image interaction specific values
  const imgRef = useRef(null);
  const imgX = useMotionValue(-1000);
  const imgY = useMotionValue(-1000);
  const imgMask = useMotionTemplate`radial-gradient(circle 250px at ${imgX}px ${imgY}px, black 0%, transparent 100%)`;

  useEffect(() => {
    const interval = setInterval(() => {
      setIsHindi(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
    }
  };

  const handleImageMouseMove = (e) => {
    if (imgRef.current) {
      const rect = imgRef.current.getBoundingClientRect();
      imgX.set(e.clientX - rect.left);
      imgY.set(e.clientY - rect.top);
    }
  };

  const handleMouseLeave = () => {
    // Move the "flashlight" away when leaving
    mouseX.set(-1000);
    mouseY.set(-1000);
    imgX.set(-1000);
    imgY.set(-1000);
  };

  return (
    <section
      id="hero"
      className={styles.hero}
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Bright grid overlay — revealed by radial mask following cursor */}
      <motion.div
        className={styles.gridBright}
        style={{
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
          y: backgroundY
        }}
      />
      <div className={styles.container}>
        <div className={styles.content}>
          {/* Visual Side (Left in new design) */}
          <motion.div
            className={styles.visual}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: imageY }}
          >
            <div
              className={styles.imageContainer}
              ref={imgRef}
              onMouseMove={handleImageMouseMove}
              onMouseLeave={() => {
                imgX.set(-1000);
                imgY.set(-1000);
              }}
            >
              <div className={styles.profileImage}>
                {/* Grayscale Base Layer */}
                <img
                  src={heroImage}
                  alt="Bhanu Pratap Singh"
                  className={styles.imageGrayscale}
                />

                {/* Color Reveal Layer (Masked) */}
                <motion.img
                  src={heroImage}
                  alt="Bhanu Pratap Singh Color Reveal"
                  className={styles.imageColor}
                  style={{
                    maskImage: imgMask,
                    WebkitMaskImage: imgMask,
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Text Side (Right in new design) */}
          <motion.div
            className={styles.textContent}
            initial="hidden"
            animate="visible"
            style={{ y: textY, opacity: textOpacity }}
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.2
                }
              }
            }}
          >
            <motion.div className={styles.headerRow} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <span className={styles.heyThere}>hey there</span>
              <ArrowDownLeft className={styles.arrowIcon} strokeWidth={3} />
            </motion.div>

            <motion.h2 className={styles.introLine} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              this is
            </motion.h2>

            <div style={{ height: '140px', overflow: 'hidden' }}> {/* Fixed height container to prevent layout shift */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={isHindi ? "hindi" : "english"}
                  className={`${styles.nameTitle} ${isHindi ? styles.hindiName : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {isHindi ? "भानु प्रताप सिंह" : "Bhanu Pratap Singh"}
                </motion.h1>
              </AnimatePresence>
            </div>

            <motion.div variants={{ hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ display: 'inline-block', width: 'fit-content' }}
              >
                <Asterisk className={styles.starIcon} size={48} />
              </motion.div>
            </motion.div>

            <motion.p className={styles.bio} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <span style={{ fontWeight: 600, color: 'var(--accent)' }}>Crafting cross-platform</span> experiences with<br />
              consistency, calm, and purpose —<br />
              helping products, teams, and <span style={{ fontWeight: 600, color: 'var(--accent)' }}>businesses grow.</span>
            </motion.p>

            <motion.div className={styles.actions} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <Button href="#work" variant="primary">
                View Work <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Button>
              <Button href={resumePdf} variant="secondary" download="Bhanu_resume-Product_designer.pdf">
                Download Resume <Download size={18} style={{ marginLeft: '8px' }} />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Section */}
      <HeroMarquee />
    </section>
  );
};

export default Hero;
