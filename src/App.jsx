import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CaseStudies from './components/CaseStudies';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import './index.css';

// Scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="app">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/case-studies" element={<CaseStudies />} />
                    </Routes>
                </main>
                <Footer />
                <AIAssistant />
            </div>
        </Router>
    );
}

export default App;
