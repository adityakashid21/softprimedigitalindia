import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';
import './Pricing.css';

const packages = [
    {
        name: "Launch",
        desc: "For startups and first MVPs",
        price: "Custom",
        features: ["1 Web/App", "Basic Automation", "1 Month Support", "SEO Optimization"],
        buttonText: "Request Quote",
        variant: "secondary"
    },
    {
        name: "Growth",
        desc: "For scaling businesses",
        price: "Custom",
        features: ["Web + Mobile App", "Advanced Automations", "Dashboards & Analytics", "3 Months Support"],
        buttonText: "Request Proposal",
        popular: true,
        variant: "primary"
    },
    {
        name: "Enterprise",
        desc: "For complex workflows",
        price: "Custom",
        features: ["Custom IT Roadmap", "Dedicated Team", "Full Scale Automation", "24/7 Priority Support"],
        buttonText: "Talk to Us",
        variant: "secondary"
    }
];

const Pricing = () => {
    return (
        <section id="pricing" className="pricing-section section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>Flexible Packages for <span className="text-gradient-blue">Every Stage</span></h2>
                    <p>Transparent pricing tailored to your needs.</p>
                </div>

                <div className="pricing-grid">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            className={`pricing-card ${pkg.popular ? 'popular' : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            {pkg.popular && <div className="popular-badge">Most Popular</div>}
                            <div className="pricing-header">
                                <h3>{pkg.name}</h3>
                                <p>{pkg.desc}</p>
                            </div>
                            <div className="price">{pkg.price}</div>
                            <ul className="features-list">
                                {pkg.features.map((feature, i) => (
                                    <li key={i}>
                                        <Check size={18} className="check-icon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Button variant={pkg.variant} onClick={() => window.location.href = '#contact'}>{pkg.buttonText}</Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
