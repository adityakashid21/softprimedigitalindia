import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your inquiry! We will get back to you shortly.");
    };

    return (
        <section id="contact" className="contact-section section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>Ready to <span className="text-gradient-blue">Build or Automate?</span></h2>
                    <p>Let's turn your idea into a high-performance digital product.</p>
                </div>

                <motion.div
                    className="contact-container"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <div className="contact-left">
                        <h3>Send us a message</h3>
                        <p>Tell us about your idea, and we’ll help you turn it into reality.</p>

                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" className="form-input" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" className="form-input" placeholder="john@company.com" required />
                            </div>
                            <div className="form-group">
                                <label>Company / Brand Name</label>
                                <input type="text" className="form-input" placeholder="Your Company" />
                            </div>
                            <div className="form-group">
                                <label>Budget Range</label>
                                <select className="form-select">
                                    <option value="">Select Budget</option>
                                    <option value="5k-10k">$5k - $10k</option>
                                    <option value="10k-25k">$10k - $25k</option>
                                    <option value="25k-50k">$25k - $50k</option>
                                    <option value="50k+">$50k+</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Project Type</label>
                                <select className="form-select">
                                    <option value="Web">Web Development</option>
                                    <option value="App">Mobile App</option>
                                    <option value="Automation">Automation</option>
                                    <option value="SaaS">SaaS Product</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea className="form-textarea" placeholder="Tell us more about your project..." required></textarea>
                            </div>
                            <Button type="submit" variant="primary">Send Inquiry</Button>
                        </form>
                    </div>

                    <div className="contact-right">
                        <h3>Book a 30-min Discovery Call</h3>
                        <p style={{ marginBottom: '30px', color: '#9CA3AF' }}>
                            Skip the email tag. Schedule a direct call with our tech leads to discuss your project.
                        </p>
                        <Button variant="accent" onClick={() => window.open('https://calendly.com', '_blank')}>Book a Call</Button>
                        <div className="trust-line">No hard sell – just honest, technical guidance.</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
