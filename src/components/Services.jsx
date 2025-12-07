import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Bot, Database, BarChart, Layers } from 'lucide-react';
import './Services.css';

const services = [
    {
        title: "Custom Web App Development",
        desc: "High-performance web apps optimized for speed, SEO, and conversion. Built with React and Next.js.",
        icon: <Code size={32} />
    },
    {
        title: "Mobile Apps (React Native)",
        desc: "Cross-platform mobile apps with native experience and app-store ready builds.",
        icon: <Smartphone size={32} />
    },
    {
        title: "Business Automation & AI",
        desc: "Automate repetitive tasks, integrate APIs, and deploy AI agents that work 24/7.",
        icon: <Bot size={32} />
    },
    {
        title: "CRM / ERP / POS Solutions",
        desc: "Custom internal tools and dashboards that centralize your operations.",
        icon: <Database size={32} />
    },
    {
        title: "SaaS Product Development",
        desc: "From MVP to full-scale SaaS – architecture, billing, and multi-tenant setups.",
        icon: <Layers size={32} />
    },
    {
        title: "Design & UI/UX",
        desc: "Clean UX, sharp UI, and ad-ready creatives that support your growth campaigns.",
        icon: <BarChart size={32} />
    }
];

const Services = () => {
    return (
        <section id="services" className="services-section section-padding">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        Services Tailored for <span className="text-gradient-blue">Modern Businesses</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        From first line of code to automated workflows – we handle the full stack.
                    </motion.p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="service-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
