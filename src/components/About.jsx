import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section section-padding">
            <div className="container about-content">
                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2>About <span className="text-gradient-blue">SoftPrime Digital</span></h2>
                    <p>
                        SoftPrime Digital is a tech-focused studio based in India, serving startups, SMEs, and enterprises across the globe.
                    </p>
                    <p>
                        We specialize in React, React Native, automation, AI agents, and high-converting digital experiences.
                        Our team blends engineering, design, and strategy to deliver solutions that are as beautiful as they are powerful.
                    </p>

                    <div className="client-chips">
                        {["Startups", "Business Owners", "Enterprises", "E-commerce Brands", "SaaS Products", "International Clients"].map(client => (
                            <span key={client} className="client-chip">{client}</span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="about-stats"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <div className="stat-card">
                        <div className="stat-number">20+</div>
                        <div className="stat-label">Projects Shipped</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">5+</div>
                        <div className="stat-label">Industries Served</div>
                    </div>
                    <div className="stat-card" style={{ gridColumn: 'span 2' }}>
                        <div className="stat-number">100%</div>
                        <div className="stat-label">Remote-friendly Collaboration</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
