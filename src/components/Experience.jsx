import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Flame, Trophy, Users, Car, ArrowUpRight } from 'lucide-react';
import './Experience.css';

const experiences = [
    {
        title: "SUPERCAR SHOWCASE",
        subtitle: "The world's most exclusive hypercars gathered in one location.",
        icon: <Car size={32} color="var(--color-yellow)" />,
        bg: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop"
    },
    {
        title: "DRIFT ARENA",
        subtitle: "High-octane tire-shredding action from top regional drifters.",
        icon: <Flame size={32} color="var(--color-yellow)" />,
        bg: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?q=80&w=2080&auto=format&fit=crop"
    },
    {
        title: "HOT WHEELS LEGENDS",
        subtitle: "The Middle East tour stops here for the ultimate custom build competition.",
        icon: <Trophy size={32} color="var(--color-yellow)" />,
        bg: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop"
    },
    {
        title: "COMMUNITY MEET",
        subtitle: "Connect with enthusiasts and lifestyle brands in a premium setting.",
        icon: <Users size={32} color="var(--color-yellow)" />,
        bg: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop"
    }
];

const Experience = () => {
    return (
        <section className="section experience-section" id="experience">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header"
                >
                    <div className="section-pre-title">ZONE 01 // IMMERSION</div>
                    <h2 className="section-title">THE RALLY <br /><span className="text-glow-yellow">EXPERIENCE</span></h2>
                    <p className="section-subtitle">
                        Step inside a world crafted for the ultimate automotive enthusiast. Experience supercars, drift arenas, car culture, community, and pure motorsport excitement.
                    </p>
                </motion.div>

                <div className="experience-showcase">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 100, rotateX: 20 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: idx * 0.15, type: 'spring', damping: 20 }}
                            className="experience-card interactive"
                        >
                            <div
                                className="exp-card-bg"
                                style={{ backgroundImage: `url(${exp.bg})` }}
                            ></div>
                            <div className="exp-card-overlay"></div>

                            {/* Kinetic Typography Hover Element */}
                            <div className="kinetic-track">
                                {Array(6).fill(null).map((_, i) => (
                                    <span key={i} className="kinetic-text">{exp.title} • </span>
                                ))}
                            </div>

                            <div className="exp-card-content">
                                <div className="exp-header-row">
                                    <div className="exp-icon-wrapper">
                                        {exp.icon}
                                    </div>
                                    <div className="exp-corner-button">
                                        <ArrowUpRight size={24} color="#000" />
                                    </div>
                                </div>

                                <div className="exp-info-block">
                                    <span className="exp-number">0{idx + 1}</span>
                                    <h3 className="exp-title">{exp.title}</h3>
                                    <p className="exp-subtitle">{exp.subtitle}</p>
                                </div>

                                <div className="exp-card-line"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
