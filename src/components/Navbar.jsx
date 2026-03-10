import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Highlights', href: '#highlights' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Partners', href: '#partners' },
        { name: 'Exhibit', href: '#exhibit' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
        >
            <div className="navbar-container">
                <div className="navbar-logo">
                    <img src="/kandura-logo.png" alt="Kandura Rally 2026" className="logo-img" />
                </div>

                <div className="navbar-links desktop-only">
                    {links.map((link, idx) => (
                        <a key={idx} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className="navbar-cta desktop-only">
                    <button className="btn-primary">Register Vehicle</button>
                </div>

                <div className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} color="#fff" /> : <Menu size={28} color="#fff" />}
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mobile-menu"
                >
                    {links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.href}
                            className="mobile-nav-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="btn-primary w-full mt-4">Register Vehicle</button>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
