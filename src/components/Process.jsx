import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Process.css';

const steps = [
    {
        title: "Discover & Strategy",
        desc: "We dive deep into your business goals, user needs, and technical requirements to build a solid roadmap."
    },
    {
        title: "UX/UI & Architecture",
        desc: "We design intuitive interfaces and plan a scalable architecture that ensures performance and growth."
    },
    {
        title: "Development & Iterations",
        desc: "Our engineers build your product using modern tech stacks, with regular updates and feedback loops."
    },
    {
        title: "Testing & Launch",
        desc: "Rigorous testing ensures a bug-free experience. We handle the deployment and go-live process smoothly."
    },
    {
        title: "Scale, Support & Automation",
        desc: "We don't just leave. We help you scale, optimize, and automate workflows for long-term success."
    }
];

const ProcessStep = ({ step, index }) => {
    return (
        <motion.div
            className="process-step"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
            </div>
            <div className="step-node">
                {index + 1}
            </div>
            {/* Spacer for the other side in desktop view */}
            <div className="step-content" style={{ visibility: 'hidden' }}></div>
        </motion.div>
    );
};

const Process = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="process" className="process-section section-padding" ref={containerRef}>
            <div className="container">
                <div className="section-header">
                    <h2>Our Process, <span className="text-gradient-blue">Fully Transparent</span></h2>
                    <p>A clear roadmap from idea to launch.</p>
                </div>

                <div className="process-container">
                    <div className="process-line-container">
                        <motion.div
                            className="process-line-fill"
                            style={{ height: lineHeight }}
                        />
                    </div>

                    {steps.map((step, index) => (
                        <ProcessStep key={index} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
