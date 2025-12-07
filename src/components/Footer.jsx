import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Linkedin, Youtube, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <Cpu size={24} color="#22D3EE" />
                            SoftPrime <span>Digital</span>
                        </div>
                        <p>Trusted Digital Partner for Apps, Websites & Automation. Building the future, one line of code at a time.</p>
                    </div>

                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Company</h4>
                            <ul>
                                <li><a href="/#about">About Us</a></li>
                                <li><a href="/#services">Services</a></li>
                                <li><a href="/#portfolio">Portfolio</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Resources</h4>
                            <ul>
                                <li><a href="#">Blog</a></li>
                                <li><Link to="/case-studies">Case Studies</Link></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Contact</h4>
                            <ul>
                                <li><a href="mailto:softprimedigitalindia@gmail.com">softprimedigitalindia@gmail.com</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="copyright">
                        © SoftPrime Digital, 2025. All rights reserved.
                    </div>
                    <div className="social-links">
                        <a href="https://www.linkedin.com/company/softprimedigital21/" target="_blank" rel="noreferrer" className="social-icon"><Linkedin size={20} /></a>
                        <a href="#" className="social-icon"><Youtube size={20} /></a>
                        <a href="#" className="social-icon"><Instagram size={20} /></a>
                        <a href="#" className="social-icon"><Twitter size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
