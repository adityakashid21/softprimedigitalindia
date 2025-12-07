import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Process from './Process';
import Portfolio from './Portfolio';
import About from './About';
import Testimonials from './Testimonials';

const Home = () => {
    return (
        <>
            <Hero />
            <Services />
            <Process />
            <Portfolio />
            <About />
            <Testimonials />
        </>
    );
};

export default Home;
