import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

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

    // Handle hash scrolling when location changes
    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/#services' },
        { name: 'Process', path: '/#process' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'About', path: '/#about' },
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        if (path.startsWith('/#')) return location.hash === path.substring(1);
        return location.pathname === path;
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <Link to="/" className="logo animated-logo">
                    <span className="logo-text">SoftPrime Digital</span>
                </Link>

                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            {link.path.startsWith('/#') ? (
                                <a href={link.path} className={`nav-link ${isActive(link.path) ? 'active' : ''}`}>
                                    {link.name}
                                </a>
                            ) : (
                                <Link to={link.path} className={`nav-link ${isActive(link.path) ? 'active' : ''}`}>
                                    {link.name}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">
                    <Button variant="primary" onClick={() => window.open('https://calendar.app.google/Rp6EsZG9QCnyVM4k9', '_blank')}>Schedule a Meeting</Button>
                </div>

                <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                    {navLinks.map((link) => (
                        <React.Fragment key={link.name}>
                            {link.path.startsWith('/#') ? (
                                <a
                                    href={link.path}
                                    className="mobile-nav-link"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <Link
                                    to={link.path}
                                    className="mobile-nav-link"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </React.Fragment>
                    ))}
                    <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Button variant="primary" onClick={() => { window.open('https://calendar.app.google/Rp6EsZG9QCnyVM4k9', '_blank'); setMobileMenuOpen(false); }}>Schedule a Meeting</Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
