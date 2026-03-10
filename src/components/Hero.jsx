import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronRight, ChevronsDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Parallax setup based on mouse movement
    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
            const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
            setMousePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Countdown logic
    useEffect(() => {
        const targetDate = new Date('2026-11-15T00:00:00').getTime();
        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            if (distance > 0) {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
                });
            }
        };
        updateCountdown();
        const interval = setInterval(updateCountdown, 60000);
        return () => clearInterval(interval);
    }, []);

    // Scroll animations
    const { scrollY } = useScroll();
    const yRange = useTransform(scrollY, [0, 1000], [0, 300]);
    const opacityRange = useTransform(scrollY, [0, 600], [1, 0]);
    const scaleRange = useTransform(scrollY, [0, 800], [1, 1.1]);

    // Power-on sequence variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.4
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="hero-section" id="hero">
            {/* Dynamic 3D Environment Background */}
            <motion.div
                className="hero-env-layer hero-env-bg"
                style={{
                    x: mousePosition.x * -15,
                    y: useTransform(useSpring(mousePosition.y * -15), (v) => v + yRange.get()),
                    scale: scaleRange
                }}
            ></motion.div>

            <div className="hero-grid-floor"></div>
            <div className="hero-gradient-overlay"></div>

            {/* Dynamic Smoke Layers responding to Parallax */}
            <motion.div
                className="hero-smoke-front animated-smoke"
                style={{ x: mousePosition.x * 40, y: mousePosition.y * 20 }}
            ></motion.div>

            <motion.div
                className="hero-content container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ opacity: opacityRange, y: useTransform(scrollY, [0, 800], [0, 150]) }}
            >
                <motion.div variants={itemVariants} className="hero-powered-by">
                    <div className="status-dot"></div>
                    <span className="powered-text">System Initialization: Powered By</span>
                    <img src="/hotwheels-logo.png" alt="Hot Wheels Legends" className="hotwheels-logo" />
                </motion.div>

                <motion.div variants={itemVariants} className="hero-headings">
                    <h1 className="hero-title">
                        KANDURA RALLY <span className="text-glow-yellow">2026</span>
                    </h1>
                    <p className="hero-subtitle">
                        The UAE's Ultimate Automotive & Lifestyle Motor Festival
                    </p>
                </motion.div>

                <motion.div variants={itemVariants} className="hero-action-area">
                    <div className="hero-buttons">
                        <button className="btn-primary">
                            <span className="btn-text">Register Vehicle</span>
                            <ChevronRight size={18} className="btn-icon" />
                        </button>
                        <button className="btn-secondary">
                            Become a Sponsor
                        </button>
                    </div>

                    <div className="hero-telemetry-box">
                        <div className="telemetry-corner tl"></div><div className="telemetry-corner tr"></div>
                        <div className="telemetry-corner bl"></div><div className="telemetry-corner br"></div>

                        <div className="countdown-label">START SEQUENCE T-MINUS</div>
                        <div className="countdown-dashboard">
                            <div className="countdown-item">
                                <span className="countdown-num">{timeLeft.days.toString().padStart(2, '0')}</span>
                                <span className="countdown-text">D</span>
                            </div>
                            <div className="countdown-separator"></div>
                            <div className="countdown-item">
                                <span className="countdown-num">{timeLeft.hours.toString().padStart(2, '0')}</span>
                                <span className="countdown-text">H</span>
                            </div>
                            <div className="countdown-separator"></div>
                            <div className="countdown-item">
                                <span className="countdown-num glow">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                                <span className="countdown-text">M</span>
                            </div>
                        </div>
                        {/* Scrambling decorative lines */}
                        <div className="digital-barcode"></div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Advanced 3D Driver Silhouette composited over smoke but under UI */}
            <motion.div
                className="hero-driver-3d"
                style={{
                    x: mousePosition.x * 25,
                    y: mousePosition.y * 10
                }}
                initial={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
                animate={{ opacity: 0.85, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 2, ease: "easeOut", delay: 1 }}
            ></motion.div>

            {/* Laser light sweeps */}
            <div className="laser-sweep laser-1"></div>
            <div className="laser-sweep laser-2"></div>

            {/* Scroll indicator down */}
            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{ opacity: opacityRange }}
            >
                <span className="scroll-text">SYSTEM READY</span>
                <ChevronsDown size={20} color="var(--color-yellow)" />
            </motion.div>
        </section>
    );
};

export default Hero;
