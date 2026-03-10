import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, CarFront, Zap, Activity } from 'lucide-react';
import './Highlights.css';

// Custom hook for scrambling numbers effect
const useScrambleNumber = (endValue, duration = 2500, inView) => {
    const [displayValue, setDisplayValue] = useState('0');

    useEffect(() => {
        if (!inView) return;

        let startTime;
        let animationFrame;
        const endStr = endValue.toString();
        const length = endStr.length;

        // Characters to scramble through
        const chars = '0123456789';

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            if (percentage < 1) {
                // Generate scrambled string
                let scrambled = '';
                for (let i = 0; i < length; i++) {
                    // As we get closer to the end, lock in the correct digits from left to right
                    const digitProgress = (percentage * length) - i;

                    if (digitProgress > 1) {
                        // Lock in correct digit
                        scrambled += endStr[i];
                    } else {
                        // Random digit
                        scrambled += chars[Math.floor(Math.random() * chars.length)];
                    }
                }
                setDisplayValue(scrambled);
                animationFrame = requestAnimationFrame(animate);
            } else {
                // Final value
                setDisplayValue(endStr);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [endValue, duration, inView]);

    return displayValue;
};

const ScramblingStat = ({ end, suffix = "", icon, label, delay = 0 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    // Stagger start based on delay
    const [startScramble, setStartScramble] = useState(false);

    useEffect(() => {
        if (inView) {
            const timer = setTimeout(() => setStartScramble(true), delay * 1000);
            return () => clearTimeout(timer);
        }
    }, [inView, delay]);

    const displayValue = useScrambleNumber(end, 2000, startScramble);

    // Format with commas if it's the final value
    const formattedValue = displayValue === end.toString() && end > 999
        ? Number(displayValue).toLocaleString()
        : displayValue;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="stat-card glass-card"
        >
            <div className="stat-edge-accent"></div>
            <div className="stat-icon-container">
                {icon}
                <div className="stat-icon-glow"></div>
            </div>
            <div className="stat-content">
                <div className="stat-value-container">
                    <span className="stat-value">{formattedValue}</span>
                    <span className="stat-suffix">{suffix}</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-label">{label}</div>
            </div>
        </motion.div>
    );
};

const stats = [
    { label: 'VISITORS EXPECTED', value: 15000, suffix: '+', icon: <Users size={24} /> },
    { label: 'SUPERCARS & CLASSICS', value: 800, suffix: '+', icon: <CarFront size={24} /> },
    { label: 'BRAND ACTIVATIONS', value: 50, suffix: '+', icon: <Activity size={24} /> },
    { label: 'ENTERTAINMENT ACTS', value: 12, suffix: '', icon: <Zap size={24} /> }
];

const Highlights = () => {
    return (
        <section className="section highlights-section" id="highlights">
            <div className="telemetry-grid-bg"></div>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="section-header"
                >
                    <div className="section-pre-title">ZONE 02 // DATA STREAM</div>
                    <h2 className="section-title">EVENT <br /><span className="text-glow">HIGHLIGHTS</span></h2>
                    <p className="section-subtitle">
                        Live telemetry of the anticipated scale and energy for the 2026 festival.
                    </p>
                </motion.div>

                <div className="stats-container">
                    {/* Main featured highlight */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="highlight-featured"
                    >
                        {/* Advanced SVG Radar */}
                        <div className="radar-container">
                            <svg className="radar-svg" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,221,0,0.1)" strokeWidth="1" />
                                <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(255,221,0,0.2)" strokeWidth="1" strokeDasharray="4 4" />
                                <circle cx="100" cy="100" r="30" fill="none" stroke="rgba(255,221,0,0.1)" strokeWidth="1" />
                                <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(255,221,0,0.1)" strokeWidth="1" />
                                <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(255,221,0,0.1)" strokeWidth="1" />

                                {/* Sweep */}
                                <g className="radar-sweep-group">
                                    <path d="M 100,100 L 100,10 A 90,90 0 0,1 190,100 Z" fill="url(#sweepGradient)" />
                                </g>

                                <defs>
                                    <radialGradient id="sweepGradient" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="rgba(255,221,0,0.5)" />
                                        <stop offset="100%" stopColor="rgba(255,221,0,0)" />
                                    </radialGradient>
                                </defs>

                                {/* Blips */}
                                <circle cx="140" cy="60" r="2" fill="var(--color-yellow)" className="radar-blip delay-1" />
                                <circle cx="60" cy="120" r="3" fill="var(--color-yellow)" className="radar-blip delay-2" />
                                <circle cx="150" cy="150" r="2" fill="var(--color-yellow)" className="radar-blip delay-3" />
                            </svg>
                        </div>

                        <div className="featured-content">
                            <div className="hud-corners">
                                <span className="tl"></span><span className="tr"></span>
                                <span className="bl"></span><span className="br"></span>
                            </div>

                            <div className="featured-badge">
                                <span className="live-dot"></span>
                                FEATURED ATTRACTION
                            </div>

                            <img src="/hotwheels-logo.png" alt="Hot Wheels Legends" className="highlight-hw-logo" />

                            <div className="featured-text-block">
                                <h3>LEGENDS TOUR MIDDLE EAST</h3>
                                <p>The global search for the next custom car to become a die-cast model comes to the Middle East. Witness incredible regional builds competing for the ultimate prize.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Standard stats grid */}
                    <div className="stats-grid">
                        {stats.map((stat, idx) => (
                            <ScramblingStat
                                key={idx}
                                end={stat.value}
                                suffix={stat.suffix}
                                icon={stat.icon}
                                label={stat.label}
                                delay={0.2 + (idx * 0.1)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Highlights;
