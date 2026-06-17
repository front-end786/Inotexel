import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DocumentTitle from './components/DocumentTitle';
import ScrollToTop from './components/ScrollToTop';
import RevealObserver from './components/RevealObserver';
import ContactRedirect from './components/ContactRedirect';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import HomeAlt from './pages/HomeAlt';
import Careers from './pages/Careers';
import './App.css';

function App() {
  return (
    <Router>
      <DocumentTitle />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactRedirect />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/home-alt" element={<HomeAlt />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
      <RevealObserver />
    </Router>
  );
}

export default App;
