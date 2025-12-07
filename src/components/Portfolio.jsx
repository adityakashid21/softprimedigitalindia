import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import Button from './Button';
import './Portfolio.css';

const projects = [
    {
        title: "E-Commerce Automation",
        desc: "Automated inventory management for a retail giant.",
        tags: ["Automation", "React", "Node.js"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder
    },
    {
        title: "FinTech Dashboard",
        desc: "Real-time analytics platform for a hedge fund.",
        tags: ["Web App", "Next.js", "D3.js"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        title: "HealthCare Mobile App",
        desc: "Patient monitoring app with wearable integration.",
        tags: ["React Native", "IoT", "Mobile"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
];

const Portfolio = () => {
    const [selectedVideo, setSelectedVideo] = useState(null);

    return (
        <section id="portfolio" className="portfolio-section section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>Work & <span className="text-gradient-blue">Results</span></h2>
                    <p>Real projects, real growth. Video breakdowns and live demos.</p>
                </div>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="portfolio-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            onClick={() => setSelectedVideo(project.videoUrl)}
                        >
                            <div className="portfolio-thumbnail">
                                <div className="play-overlay">
                                    <Play size={24} fill="white" />
                                </div>
                            </div>
                            <div className="portfolio-info">
                                <h3>{project.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: '#9CA3AF', marginBottom: '10px' }}>{project.desc}</p>
                                <div className="portfolio-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="tag-chip">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="case-study-highlight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div>
                        <h3>How we automated a business workflow and saved 40+ hours/month</h3>
                        <p style={{ marginTop: '15px', color: '#9CA3AF' }}>
                            We implemented a custom AI agent that handles customer inquiries and schedules appointments automatically, allowing the team to focus on high-value tasks.
                        </p>
                        <div className="case-study-stats">
                            <div className="stat-item">
                                <h4>40h+</h4>
                                <p>Saved Monthly</p>
                            </div>
                            <div className="stat-item">
                                <h4>3x</h4>
                                <p>Conversion Rate</p>
                            </div>
                        </div>
                        <Button variant="secondary" className="mt-6" style={{ marginTop: '30px' }}>Read Case Study</Button>
                    </div>
                    <div style={{ height: '300px', background: '#1e293b', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Placeholder for chart or visual */}
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '4rem', fontWeight: 'bold', color: '#22D3EE' }}>+128%</div>
                            <div style={{ color: '#fff' }}>Efficiency Boost</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        className="video-modal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedVideo(null)}
                    >
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            <button className="close-modal" onClick={() => setSelectedVideo(null)}>
                                <X size={30} />
                            </button>
                            <iframe
                                width="100%"
                                height="100%"
                                src={selectedVideo}
                                title="Project Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Portfolio;
