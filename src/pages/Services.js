import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesHeroSVG from "../components/ServicesHeroSVG";
import useScrollToContact from "../hooks/useScrollToContact";
import "./Services.css";

const Services = () => {
  const scrollToContact = useScrollToContact();
  return (
    <div className="services-page">
      <Navbar />

      <section className="services-hero">
        <div className="services-hero-content">
          <h1>
            Innovation that <span className="highlight">Scales With You</span>
          </h1>
          <p className="services-description">
            From AI-powered insights to cloud-scale infrastructure, our platform
            is engineered to enhance your team's ability to build and deploy
            world-class digital products.
          </p>
          <div className="hero-buttons">
            <button type="button" className="btn-primary" onClick={scrollToContact}>
              Get Started
            </button>
            <Link to="/home-alt" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        <div className="services-hero-svg">
          <ServicesHeroSVG />
        </div>
      </section>

      <section className="services-grid reveal">
        <div className="services-container">
          <h2 className="section-title">
            Comprehensive <span className="highlight">Tech Solutions</span>
          </h2>
          <p className="section-subtitle">
            Share your goals and challenges with us, and we'll provide the tools
            and services your modern enterprise needs.
          </p>

          <div className="services-cards">
            <div className="service-card">
              <div className="service-icon">
                <img src="/images/mobile.png" alt="Android Icon" />
              </div>
              <h3>Mobile Applications</h3>
              <p>
                We build mobile apps that don't crash, lag, or frustrate users.
                iOS, Android, or both—we've got you covered.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/web app.png" alt="Web Icon" />
              </div>
              <h3>Web Applications</h3>
              <p>
                We design and develop fast, reliable web applications that look
                great and perform flawlessly—even on demo day.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/ui-ux.png" alt="Design Icon" />
              </div>
              <h3>UI/UX Design</h3>
              <p>
                We craft intuitive interfaces and seamless user experiences
                that make your product enjoyable and easy to use.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/AI SAAS PRODUCTS.png" alt="AI SAAS PRODUCT" />
              </div>
              <h3>AI SaaS Products</h3>
              <p>
                We build scalable, AI-powered SaaS products that automate
                workflows, surface insights, and grow with your business.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/AI DEVELOPMENT.png" alt="AI DEV Icon" />
              </div>
              <h3>AI Development</h3>
              <p>
                From custom models to intelligent integrations, we develop AI
                solutions tailored to your product and industry.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/automations.png" alt="Automation Icon" />
              </div>
              <h3>Claude Automation</h3>
              <p>
                We automate your workflows so you can scale without adding
                headcount. Custom-built, done-for-you solutions that drive
                measurable results.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img
                  src="/images/BLOCKCHAIN AND WEB3.png"
                  alt="Blockchain Icon"
                />
              </div>
              <h3>Blockchain & Web3</h3>
              <p>
                Decentralized applications and smart contracts. Build the future
                of finance, gaming, and digital ownership.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/images/ai-ml.png" alt="AI/ML Icon" />
              </div>
              <h3>AI/ML Solutions</h3>
              <p>
                We help you add practical AI to your product—the useful kind,
                not the "ask me anything and I'll hallucinate" kind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-section reveal">
        <div className="why-container">
          <h2>Why InoTexel?</h2>

          <div className="why-cards">
            <div className="why-card">
              <div className="why-icon">
                <img src="/images/why-inotexel (1).png" alt="Fast Icon" />
              </div>
              <h3>Rapid Deployment</h3>
              <p>
                Our CI/CD pipelines and automated testing ensure you get
                features to market faster without breaking things.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <img src="/images/why-inotexel (2).png" alt="Security Icon" />
              </div>
              <h3>Enterprise Security</h3>
              <p>
                Security is baked in, not bolted on. We follow industry best
                practices to protect your data and intellectual property.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <img src="/images/why-inotexel (3).png" alt="Support Icon" />
              </div>
              <h3>24/7 Support</h3>
              <p>
                Our global team ensures that someone is always watching your
                infrastructure, ready to respond to any incident.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-section reveal">
        <div className="testimonial-container">
          <h2>Trusted by innovative teams</h2>
          <div className="testimonial-logos">
            <div className="company-logo">Acme Corp</div>
            <div className="company-logo">Quantum</div>
            <div className="company-logo">Echo Valley</div>
            <div className="company-logo">Celestial</div>
          </div>

          <div className="testimonial-card">
            <p className="testimonial-text">
              "InoTexel transformed our legacy systems into a modern,
              cloud-native infrastructure. The results were immediate—50% faster
              deployments and a 99.9% uptime. Our developers love the platform."
            </p>
            <div className="testimonial-author">
              {/* <div className="author-avatar"></div> */}
              <div>
                <p className="author-name">Sarah Chen</p>
                <p className="author-title">CTO, TechFlow Inc</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to start your project?</h2>
          <p>
            Let's discuss how InoTexel can help you achieve your business goals
            through technology.
          </p>
          <div className="cta-buttons">
            <button type="button" className="btn-primary" onClick={scrollToContact}>
              Schedule Consultation
            </button>
            <button className="btn-secondary">View Pricing</button>
          </div>
          <p className="cta-note">
            Free consultation • No commitment required
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
