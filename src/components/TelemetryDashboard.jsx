import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import './TelemetryDashboard.css';

const TelemetryDashboard = () => {
    const containerRef = useRef(null);
    const inView = useInView(containerRef, { once: true, margin: "-100px" });

    // Fake telemetry numbers that update constantly
    const [speed, setSpeed] = useState(0);
    const [rpm, setRpm] = useState(0);

    useEffect(() => {
        if (inView) {
            const interval = setInterval(() => {
                setSpeed(Math.floor(Math.random() * (280 - 270 + 1) + 270));
                setRpm(Math.floor(Math.random() * (8500 - 8200 + 1) + 8200));
            }, 500);
            return () => clearInterval(interval);
        }
    }, [inView]);

    return (
        <section className="section telemetry-section" ref={containerRef}>
            <div className="telemetry-hud-bg"></div>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="section-header"
                >
                    <h2 className="section-title text-glow-yellow"><span>RALLY TELEMETRY</span></h2>
                    <p className="section-subtitle telemetry-subtitle">
                        <span className="blinking-dot"></span> LIVE PERFORMANCE INDICATORS OF THE KANDURA RALLY EXPERIENCE.
                    </p>
                </motion.div>

                <div className="dashboard-grid">
                    {/* Main Track Map Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="dashboard-panel track-panel"
                    >
                        <div className="panel-header">ROUTE NAVIGATION SYSTEM</div>
                        <div className="track-container">
                            {/* SVG Track */}
                            <svg className="rally-track" viewBox="0 0 400 200">
                                <path
                                    id="track-path"
                                    d="M 50,150 C 50,50 150,50 200,100 C 250,150 350,150 350,50"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.1)"
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 50,150 C 50,50 150,50 200,100 C 250,150 350,150 350,50"
                                    fill="none"
                                    stroke="var(--color-yellow)"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    className="track-glow-line"
                                    filter="drop-shadow(0 0 6px var(--color-yellow))"
                                />

                                {/* Moving Car Dot */}
                                <circle r="6" fill="#fff" className="moving-car" filter="drop-shadow(0 0 8px #fff)">
                                    <animateMotion
                                        dur="8s"
                                        repeatCount="indefinite"
                                        path="M 50,150 C 50,50 150,50 200,100 C 250,150 350,150 350,50"
                                    />
                                </circle>

                                {/* Checkpoints */}
                                <circle cx="50" cy="150" r="4" fill="var(--color-yellow)" />
                                <text x="35" y="170" fill="var(--color-light-gray)" fontSize="10" fontFamily="var(--font-display)">START</text>

                                <circle cx="200" cy="100" r="4" fill="var(--color-yellow)" />
                                <text x="180" y="120" fill="var(--color-light-gray)" fontSize="10" fontFamily="var(--font-display)">CP-1</text>

                                <circle cx="350" cy="50" r="4" fill="var(--color-yellow)" />
                                <text x="330" y="40" fill="var(--color-light-gray)" fontSize="10" fontFamily="var(--font-display)">FINISH</text>
                            </svg>
                        </div>
                    </motion.div>

                    {/* Metric Panels */}
                    <div className="metrics-column">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="dashboard-panel metric-panel"
                        >
                            <div className="panel-header">EXPECTED FOOTFALL</div>
                            <div className="metric-value">15,000<span className="metric-suffix">K</span></div>
                            <div className="metric-bar"><div className="metric-fill" style={{ width: '85%' }}></div></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="dashboard-panel metric-panel"
                        >
                            <div className="panel-header">CARS & BIKES</div>
                            <div className="metric-value">800<span className="metric-suffix">+</span></div>
                            <div className="metric-bar"><div className="metric-fill" style={{ width: '92%' }}></div></div>
                        </motion.div>
                    </div>

                    <div className="metrics-column">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="dashboard-panel metric-panel"
                        >
                            <div className="panel-header">MEDIA VALUE</div>
                            <div className="metric-value">$2.5<span className="metric-suffix">M</span></div>
                            <div className="metric-bar"><div className="metric-fill" style={{ width: '75%' }}></div></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="dashboard-panel metric-panel highlight"
                        >
                            <div className="panel-header">HW LEGENDS TOUR</div>
                            <div className="metric-value">GLOBAL<span className="metric-suffix"> FINALIST</span></div>
                            <div className="live-status">LIVE TRACKING <span className="blinking-dot ms-2"></span></div>
                        </motion.div>
                    </div>

                    {/* Live Speedometer decorative */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="dashboard-panel speed-panel"
                    >
                        <div className="panel-header">LIVE TELEMETRY</div>
                        <div className="speed-display">
                            <div className="speed-num">{speed}</div>
                            <div className="speed-unit">KM/H</div>
                        </div>
                        <div className="rpm-display">
                            <div className="rpm-num">{rpm}</div>
                            <div className="rpm-unit">RPM</div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="telemetry-cta-strip"
                >
                    <button className="btn-primary">Register Your Car <ChevronRight size={18} /></button>
                    <button className="btn-secondary">Buy Event Tickets <ChevronRight size={18} /></button>
                </motion.div>
            </div>
        </section>
    );
};

export default TelemetryDashboard;
