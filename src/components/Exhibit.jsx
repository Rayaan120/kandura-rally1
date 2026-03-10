import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Store, Zap, CheckCircle2, ChevronRight } from 'lucide-react';
import './Exhibit.css';

const exhibitorTypes = [
    { icon: <Building2 className="holo-icon" />, text: "Automotive Manufacturers" },
    { icon: <Store className="holo-icon" />, text: "Aftermarket & Tuning Garages" },
    { icon: <Briefcase className="holo-icon" />, text: "Lifestyle & Apparel Brands" },
    { icon: <Zap className="holo-icon" />, text: "Performance Parts & Accessories" },
];

const exhibitorBenefits = [
    "Direct access to 15,000+ targeted motorsport enthusiasts",
    "Premium exhibition space within the main festival footprint",
    "Brand inclusion in event marketing and digital campaigns",
    "Networking opportunities with VIPs, owners, and industry leaders",
];

const Exhibit = () => {
    return (
        <section className="section exhibit-section" id="exhibit">
            {/* Background Holographic Grid */}
            <div className="holo-grid-bg"></div>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <div className="section-pre-title center">ZONE 05 // COMMERCE</div>
                    <h2 className="section-title center">EXHIBIT <span className="text-glow-yellow">WITH US</span></h2>
                    <p className="section-subtitle center">
                        Position your brand at the center of the Middle East's most anticipated automotive festival.
                    </p>
                </motion.div>

                <div className="exhibit-panels">
                    {/* Holographic Panel 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, rotateY: -15 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="exhibit-panel holo-panel panel-left"
                    >
                        <div className="holo-scanline"></div>
                        <div className="panel-content">
                            <h3>WHO SHOULD EXHIBIT</h3>
                            <div className="panel-divider"></div>

                            <ul className="exhibit-list">
                                {exhibitorTypes.map((item, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (idx * 0.1) }}
                                        className="holo-list-item"
                                    >
                                        <div className="icon-box">
                                            {item.icon}
                                            <div className="icon-glow"></div>
                                        </div>
                                        <span>{item.text}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Central Energy Core */}
                    <div className="exhibit-connector">
                        <div className="connector-core">
                            <div className="core-ring"></div>
                            <div className="core-pulse"></div>
                        </div>
                        <div className="connector-line-top"></div>
                        <div className="connector-line-bottom"></div>
                    </div>

                    {/* Holographic Panel 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotateY: 15 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
                        className="exhibit-panel holo-panel panel-right"
                    >
                        <div className="holo-scanline reverse"></div>
                        <div className="panel-content">
                            <h3>WHAT YOU GET</h3>
                            <div className="panel-divider"></div>

                            <ul className="benefit-list">
                                {exhibitorBenefits.map((benefit, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + (idx * 0.1) }}
                                        className="benefit-item"
                                    >
                                        <CheckCircle2 className="benefit-icon" />
                                        <p>{benefit}</p>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="exhibit-cta-area"
                >
                    <button className="btn-primary">
                        Request Exhibitor Deck <ChevronRight size={18} />
                    </button>
                    <button className="btn-secondary">
                        WhatsApp Our Team
                    </button>
                </motion.div>

            </div>
        </section>
    );
};

export default Exhibit;
