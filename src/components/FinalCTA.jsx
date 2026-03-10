import React from 'react';
import { motion } from 'framer-motion';
import { Car, Ticket, Handshake, ChevronRight } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
    return (
        <section className="section final-cta-section" id="contact">
            <div className="finish-line-bg"></div>
            <div className="headlights-glow"></div>

            <div className="container final-content">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mini-dashboard"
                >
                    <span className="mini-dash-label">SECURE YOUR SPOT</span>
                    <div className="mini-dash-loader">
                        <div className="mini-dash-bar"></div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title center text-glow">JOIN THE KANDURA RALLY EXPERIENCE</h2>
                    <p className="section-subtitle center">
                        The grid is forming. Whether you're showcasing an elite build, experiencing the thrill as a spectator, or partnering your brand, your spot awaits.
                    </p>
                </motion.div>

                <div className="cta-cards">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="cta-card glass-card"
                    >
                        <div className="cta-icon-wrapper">
                            <Car size={32} color="var(--color-yellow)" />
                        </div>
                        <h3>Register Your Car</h3>
                        <p>Join the Supercar Showcase or Drift Arena. Limited spaces available for elite builds.</p>
                        <button className="btn-primary cta-action">
                            Apply Now <ChevronRight size={18} />
                        </button>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="cta-card glass-card featured-cta"
                    >
                        <div className="cta-icon-wrapper">
                            <Ticket size={32} color="var(--color-black)" />
                        </div>
                        <h3>Buy Event Tickets</h3>
                        <p>Don't miss the Middle East's premier automotive lifestyle festival. Get your pass today.</p>
                        <button className="btn-primary cta-action black-btn">
                            Get Tickets <ChevronRight size={18} />
                        </button>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="cta-card glass-card"
                    >
                        <div className="cta-icon-wrapper">
                            <Handshake size={32} color="var(--color-yellow)" />
                        </div>
                        <h3>Become a Sponsor</h3>
                        <p>Align your brand with the ultimate motoring community and reach thousands of fans.</p>
                        <button className="btn-secondary cta-action">
                            Partner With Us <ChevronRight size={18} />
                        </button>
                    </motion.div>
                </div>

                <div className="finish-line-marker"></div>
            </div>
        </section>
    );
};

export default FinalCTA;
