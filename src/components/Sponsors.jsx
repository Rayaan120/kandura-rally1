import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Zap } from 'lucide-react';
import './Sponsors.css';

const poweredBy = { name: "Hot Wheels Legends", logo: "/hotwheels-logo.png" };

const titleSponsor = { name: "Title Sponsor", desc: "Premium Positioning" };

const officialPartners = [
    { name: "Partner 1", desc: "Automotive" },
    { name: "Partner 2", desc: "Lifestyle" },
    { name: "Partner 3", desc: "Beverage" }
];

const communityPartners = [
    { name: "Club 1" }, { name: "Club 2" }, { name: "Club 3" }, { name: "Club 4" }
];

const SponsorCard = ({ children, className = "", delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay }}
            className={`sponsor-card glass-card ${className}`}
        >
            {/* Glitch hover borders */}
            <span className="card-border border-top"></span>
            <span className="card-border border-right"></span>
            <span className="card-border border-bottom"></span>
            <span className="card-border border-left"></span>
            {children}
        </motion.div>
    );
};

const Sponsors = () => {
    const gridRef = useRef(null);
    const isInView = useInView(gridRef, { once: false, amount: 0.1 });

    return (
        <section className="section sponsors-section" id="partners">
            {/* Scanning Laser Line Effect over the whole section */}
            <div className={`sponsor-laser-scanner ${isInView ? 'scanning' : ''}`}></div>

            <div className="container" ref={gridRef}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <div className="section-pre-title center">ZONE 04 // ALLIANCES</div>
                    <h2 className="section-title center">THE STARTING <span className="text-glow-yellow">GRID</span></h2>
                    <p className="section-subtitle center">
                        Backed by the biggest names in automotive culture and lifestyle.
                    </p>
                </motion.div>

                <div className="sponsors-hierarchy">

                    {/* Tier 1: Powered By */}
                    <div className="sponsor-tier tier-powered-by">
                        <h3 className="tier-title"><Zap size={16} /> POWERED BY</h3>
                        <SponsorCard className="sponsor-featured" delay={0.2}>
                            <div className="powered-glow-bg"></div>
                            <img src={poweredBy.logo} alt={poweredBy.name} className="sponsor-logo-large hw-special" />
                            <div className="sponsor-status">OFFICIAL GLOBAL PARTNER</div>
                        </SponsorCard>
                    </div>

                    {/* Tier 2: Title & Platinum */}
                    <div className="sponsor-tier tier-platinum">
                        <h3 className="tier-title"><Target size={16} /> TITLE PARTNER</h3>
                        <SponsorCard className="sponsor-title" delay={0.4}>
                            <div className="sponsor-placeholder title-placeholder">
                                <span className="placeholder-text">AVAILABLE</span>
                                <span className="placeholder-desc">{titleSponsor.desc}</span>
                            </div>
                        </SponsorCard>
                    </div>

                    {/* Tier 3: Official Partners */}
                    <div className="sponsor-tier tier-gold">
                        <h3 className="tier-title">OFFICIAL PARTNERS</h3>
                        <div className="sponsors-grid-3">
                            {officialPartners.map((partner, idx) => (
                                <SponsorCard key={idx} className="sponsor-official" delay={0.2 + (idx * 0.1)}>
                                    <div className="sponsor-placeholder">
                                        <span className="placeholder-text">PARTNER {idx + 1}</span>
                                        <span className="placeholder-desc">{partner.desc}</span>
                                    </div>
                                </SponsorCard>
                            ))}
                        </div>
                    </div>

                    {/* Tier 4: Community Partners */}
                    <div className="sponsor-tier tier-community">
                        <h3 className="tier-title">COMMUNITY PARTNERS</h3>
                        <div className="sponsors-grid-4">
                            {communityPartners.map((partner, idx) => (
                                <SponsorCard key={idx} className="sponsor-community" delay={0.1 + (idx * 0.05)}>
                                    <div className="sponsor-placeholder small">
                                        <span className="placeholder-text">CLUB</span>
                                    </div>
                                </SponsorCard>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Sponsors;
