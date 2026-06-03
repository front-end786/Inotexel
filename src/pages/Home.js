import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AIHeroSVG from "../components/AIHeroSVG";
import Contact from "./Contact";
import useReveal from "../hooks/useReveal";
import "./Home.css";
import { Link, useLocation } from "react-router-dom";

const Home = () => {
  useReveal();

  /* ── Rotating hero phrases ── */
  const phrases = [
    "Transforming Ideas into",
    "Building the Future of",
    "Empowering Businesses with",
    "Driving Innovation through",
    "Elevating Experiences with",
  ];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);
  const statsRef = useRef(null);
  const [counts, setCounts] = useState({ c500: 0, c35: 0, c100: 0 });
  const [dividerVisible, setDivider] = useState(false);
  const location = useLocation();

  /* ── Hash scroll handling ── */
  useEffect(() => {
    if (location.hash === "#contact") {
      setTimeout(() => {
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  /* ── smooth counter helper ── */
  const animateCount = (to, duration, key) => {
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);          // ease-out cubic
      setCounts(c => ({ ...c, [key]: Math.floor(to * eased) }));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ── Rotating phrase interval ── */
  useEffect(() => {
    const id = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setPhraseIdx(i => (i + 1) % phrases.length);
        setFadeIn(true);
      }, 380);
    }, 2800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Stats IntersectionObserver (re-triggers on re-enter) ── */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDivider(true);
          animateCount(500, 1600, "c500");
          animateCount(35, 1200, "c35");
          animateCount(100, 1800, "c100");
        } else {
          /* reset so it re-animates next time */
          setDivider(false);
          setCounts({ c500: 0, c35: 0, c100: 0 });
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="home-page">
      <Navbar />

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              <span className={`hero-static-text hero-phrase ${fadeIn ? "phrase-in" : "phrase-out"}`}>
                {phrases[phraseIdx]}
              </span>{" "}
              <span className="highlight">
                Intelligent Digital Solutions
              </span>
            </h1>
            <p className="hero-description">
              Celebrate the joy of accomplishment with an app designed to track
              your progress, motivate your efforts, and celebrate your
              successes.
            </p>
            <div className="hero-buttons">
              <Link to="/services">
                {" "}
                <button className="btn-primary">Explore Services</button>
              </Link>
              <a href="#contact">
                <button className="btn-secondary">Contact Us</button>
              </a>
            </div>
          </div>

          <div className="hero-image">
            <AIHeroSVG />
          </div>
        </div>
      </section>

      <section className="growth-section reveal">
        <p className="pill-intro">Boost your productivity</p>
        <div className="growth-content">
          <h2>A more effective way to track progress</h2>
          <p>
            Effortlessly turn your ideas into a fully functional, responsive,
            no-code SaaS website in just minutes with the set of free components
            for Framer.
          </p>
        </div>
      </section>

      <section className="journey-section reveal">
        <h2>Our Journey</h2>
        <p className="journey-subtitle">
          From a garage startup to a global powerhouse
        </p>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-content">
              <h3>The Inception</h3>
              <p>
                It began with a simple idea: what if we could make cloud
                infrastructure as easy to use as a smartphone? Three engineers
                in San Francisco set out to make that vision a reality.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Series A Funding</h3>
              <p>
                Our vision resonated. Leading VCs believed in our mission to
                democratize cloud infrastructure, providing the runway to scale
                our team and technology.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Global Expansion</h3>
              <p>
                From a small startup to a global presence. We opened offices
                across three continents, bringing our platform to developers
                worldwide.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Defining the Standard</h3>
              <p>
                Today, we're not just building products—we're setting the
                standard for what modern cloud infrastructure should be.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section" ref={statsRef}>
        <div className="stats-inner">
          <div className="stats-left">
            <h2 className="stats-label">Vision of InoTexel</h2>
          </div>
          <div className="stats-right">
            <p className="stats-description">
              For more than 5 years, we've been at the forefront of building
              digital products — transforming complex ideas into scalable,
              intelligent solutions through{" "}
              <span className="stats-highlight">AI, Cloud & Innovation.</span>
            </p>
            <div className="stats-grid">
              <div className="stat-item">
                <h3>{counts.c500}<span className="stat-suffix">+</span></h3>
                <p>Enterprise clients</p>
              </div>
              <div className="stat-item">
                <h3>{counts.c35}</h3>
                <p>Global data centers</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Customer support</p>
              </div>
              <div className="stat-item">
                <h3>{counts.c100}<span className="stat-suffix">M+</span></h3>
                <p>API requests daily</p>
              </div>
            </div>
          </div>
        </div>
        <div className={`stats-divider${dividerVisible ? " stats-divider--animate" : ""}`}></div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to start your project?</h2>
          <p>
            Let's discuss how we can help you achieve your business goals
            through technology.
          </p>
          <div className="cta-buttons">
            <Link to="/contact">
              <button className="btn-primary">Schedule Project</button>
            </Link>
            <Link to="/projects">
              <button className="btn-secondary">View Projects</button>
            </Link>
          </div>
          <p className="cta-note">
            No credit card required • Free 14-day trial
          </p>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
