import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Info */}
                    <div className="footer-brand">
                        <img src="/kandura-logo.png" alt="Kandura Rally" className="footer-logo" />
                        <p className="footer-desc">
                            The Middle East's ultimate automotive and lifestyle motor festival. Celebrating car culture, community, and competition.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-link"><Instagram size={20} /></a>
                            <a href="#" className="social-link"><Facebook size={20} /></a>
                            <a href="#" className="social-link"><Twitter size={20} /></a>
                            <a href="#" className="social-link"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4 className="footer-heading">NAVIGATION</h4>
                        <ul>
                            <li><a href="#about">About the Rally</a></li>
                            <li><a href="#experience">The Experience</a></li>
                            <li><a href="#gallery">Past Moments</a></li>
                            <li><a href="#partners">Sponsors</a></li>
                            <li><a href="#exhibit">Exhibit with Us</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-contact">
                        <h4 className="footer-heading">CONTACT US</h4>
                        <ul>
                            <li>
                                <MapPin size={18} className="contact-icon" />
                                Dubai Autodrome, UAE
                            </li>
                            <li>
                                <Mail size={18} className="contact-icon" />
                                info@kandurarally.com
                            </li>
                            <li>
                                <Phone size={18} className="contact-icon" />
                                +971 50 123 4567
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="copyright">
                        &copy; {new Date().getFullYear()} Kandura Rally. All rights reserved.
                    </div>
                    <div className="powered-by-footer">
                        <span>POWERED BY</span>
                        <img src="/hotwheels-logo.png" alt="Hot Wheels Legends" className="footer-hw-logo" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
