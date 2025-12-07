import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ShieldCheck } from 'lucide-react';
import Button from './Button';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg-elements">
                <div className="hero-orb hero-orb-1"></div>
                <div className="hero-orb hero-orb-2"></div>
            </div>

            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>
                        We Build Apps, Websites & <span className="text-gradient-blue">Automation Solutions</span>
                    </h1>
                    <p>
                        High-Performance Digital Experiences for Growing Businesses.
                        SoftPrime Digital is a modern engineering studio helping startups and enterprises build high-performance apps, websites, and automations.
                    </p>

                    <ul className="hero-bullets">
                        <li><CheckCircle size={20} color="#22D3EE" /> Apps & Websites that scale</li>
                        <li><CheckCircle size={20} color="#22D3EE" /> Automation & AI Agents for your business</li>
                        <li><CheckCircle size={20} color="#22D3EE" /> High-converting digital experiences</li>
                    </ul>

                    <div className="hero-actions">
                        <Button variant="primary" onClick={() => window.open('https://calendar.app.google/Rp6EsZG9QCnyVM4k9', '_blank')}>Schedule a Meeting</Button>
                    </div>

                    <div className="trust-badge">
                        <ShieldCheck size={20} />
                        <span>Trusted digital partner since 2025</span>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="hero-3d-text-container">
                        <div className="hero-3d-text">
                            <span className="layer">SoftPrime</span>
                            <span className="layer">SoftPrime</span>
                            <span className="layer">SoftPrime</span>
                            <span className="text-content">SoftPrime</span>
                        </div>
                        <div className="hero-3d-subtext">Digital</div>
                    </div>

                    <div className="floating-card card-1">
                        <div style={{ fontSize: '0.8rem', color: '#9CA3AF', marginBottom: '5px' }}>Active Users</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>12,450</div>
                        <div style={{ fontSize: '0.8rem', color: '#10B981' }}>+24% this week</div>
                    </div>

                    <div className="floating-card card-2">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#2563EB' }}></div>
                            <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Automation</div>
                                <div style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>Running...</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
