import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "CEO, TechFlow",
        quote: "SoftPrime Digital transformed our outdated platform into a sleek, high-performing web app. Their attention to detail and speed is unmatched. We've seen a 40% increase in user engagement since the launch.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
        name: "David Chen",
        role: "Founder, AutomateX",
        quote: "The automation solutions they built saved us hundreds of hours. Highly professional team that truly understands business growth. It's rare to find a partner who cares as much about your success as you do.",
        image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
        name: "Elena Rodriguez",
        role: "Marketing Director, GlowUp",
        quote: "Incredible design and seamless functionality. Our conversion rates doubled after launching the new site built by SoftPrime. The team was responsive, creative, and a joy to work with throughout the entire process.",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 8000); // Slower interval for better reading time
        return () => clearInterval(interval);
    }, [currentIndex]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="testimonials-section section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>What Our <span className="text-gradient-blue">Clients Say</span></h2>
                    <p>Stories from brands we’ve helped grow.</p>
                </div>

                <div className="testimonials-wrapper">
                    <button className="nav-btn prev-btn" onClick={prevSlide}>
                        <ChevronLeft size={32} />
                    </button>

                    <div className="testimonials-container">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentIndex}
                                className="testimonial-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div className="quote-mark">“</div>
                                <p className="testimonial-text">{testimonials[currentIndex].quote}</p>

                                <div className="client-profile">
                                    <img
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        className="client-image"
                                    />
                                    <div className="client-details">
                                        <h4>{testimonials[currentIndex].name}</h4>
                                        <p>{testimonials[currentIndex].role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button className="nav-btn next-btn" onClick={nextSlide}>
                        <ChevronRight size={32} />
                    </button>
                </div>

                <div className="dots">
                    {testimonials.map((_, index) => (
                        <div
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
