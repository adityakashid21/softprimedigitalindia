import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart, Users, Globe, Smartphone } from 'lucide-react';
import './CaseStudies.css';
import Button from './Button';

const caseStudies = [
    {
        id: 1,
        title: "E-Commerce Revolution",
        client: "FashionHub",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "A complete overhaul of an e-commerce platform resulting in a 200% increase in sales.",
        stats: [
            { label: "Sales Increase", value: "200%" },
            { label: "Load Time", value: "< 1s" },
            { label: "User Retention", value: "+45%" }
        ],
        technologies: ["React", "Node.js", "MongoDB", "Stripe"]
    },
    {
        id: 2,
        title: "FinTech Dashboard",
        client: "CoinTrack",
        category: "Custom Software",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Real-time cryptocurrency tracking dashboard with advanced analytics and reporting.",
        stats: [
            { label: "Data Points", value: "1M+" },
            { label: "Active Users", value: "50k+" },
            { label: "Uptime", value: "99.99%" }
        ],
        technologies: ["Vue.js", "Python", "AWS", "WebSockets"]
    },
    {
        id: 3,
        title: "Healthcare App",
        client: "MediCare",
        category: "Mobile App",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Patient management system streamlining appointments and medical records.",
        stats: [
            { label: "App Downloads", value: "100k+" },
            { label: "Booking Efficiency", value: "+60%" },
            { label: "Patient Satisfaction", value: "4.8/5" }
        ],
        technologies: ["React Native", "Firebase", "GCP"]
    }
];

const CaseStudies = () => {
    return (
        <div className="case-studies-page">
            <div className="case-studies-header">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        Our <span className="text-gradient-blue">Success Stories</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Explore how we've helped businesses transform and grow through digital innovation.
                    </motion.p>
                </div>
            </div>

            <div className="container case-studies-list">
                {caseStudies.map((study, index) => (
                    <motion.div
                        key={study.id}
                        className="case-study-card-large"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="study-image">
                            <img src={study.image} alt={study.title} />
                            <div className="study-overlay">
                                <span className="study-category">{study.category}</span>
                            </div>
                        </div>
                        <div className="study-content">
                            <h3>{study.title}</h3>
                            <p className="client-name">Client: {study.client}</p>
                            <p className="study-description">{study.description}</p>

                            <div className="study-stats">
                                {study.stats.map((stat, i) => (
                                    <div key={i} className="stat-box">
                                        <span className="stat-value">{stat.value}</span>
                                        <span className="stat-label">{stat.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="study-tech">
                                {study.technologies.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>

                            <Button variant="secondary" className="view-case-btn">
                                View Case Study <ArrowRight size={16} />
                            </Button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="cta-section">
                <div className="container">
                    <h2>Ready to write your success story?</h2>
                    <Button variant="primary" onClick={() => window.open('https://calendar.app.google/Rp6EsZG9QCnyVM4k9', '_blank')}>
                        Start Your Project
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default CaseStudies;
