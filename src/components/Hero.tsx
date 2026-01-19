import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import "./Hero.css";

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  imageAlt?: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function Hero({
  title,
  subtitle,
  imageUrl,
  imageAlt = "",
  ctaText,
  ctaLink,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);

  // Scroll-based animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Overlay darkness increases on scroll
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.6]);

  return (
    <section ref={containerRef} className="hero-modern">
      {/* Background Image - Fixed */}
      <div className="hero-image-container">
        <div className="hero-image-wrapper-modern">
          <img src={imageUrl} alt={imageAlt} className="hero-image-modern" />
        </div>
        <motion.div
          className="hero-overlay-modern"
          style={{ opacity: overlayOpacity }}
        />
      </div>

      {/* Content - Stays visible, gets covered by sections */}
      <div className="hero-content-modern">
        <div className="hero-text-modern">
          {/* Small intro text */}
          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>

          {/* Large title - Bellevoire style */}
          <motion.h1
            className="hero-title-modern"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.4,
              ease: [0.6, 0.01, 0.05, 0.95],
            }}
          >
            {title}
          </motion.h1>

          {/* CTA Button */}
          {ctaText && ctaLink && (
            <motion.div
              className="hero-cta-wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.a
                href={ctaLink}
                className="hero-cta-modern"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{ctaText}</span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="hero-cta-arrow"
                >
                  <path
                    d="M4 10H16M16 10L10 4M16 10L10 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.a>
            </motion.div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="hero-scroll-modern"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
      >
        <motion.div
          className="scroll-line"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
