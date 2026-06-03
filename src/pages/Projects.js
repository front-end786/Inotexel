import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import useProjectScrollReveal from "../hooks/useProjectScrollReveal";
import "./Projects.css";

const projectsData = [
  {
    title: "Deep Thought AI",
    description:
      "Deep Thought AI is a revolutionary multi-agent chatbot platform that leverages cutting-edge AI technologies to create intelligent and engaging conversations.",
    image: "/images/deepthughtai.png",
    tags: ["AI", "Multi-Agent", "Chat"],
  },
  {
    title: "Defizer Ai SaaS",
    description:
      "Defizer Ai SaaS is a powerful AI-driven software-as-a-service platform that provides businesses with advanced analytics and automation tools to optimize their operations and drive growth.",
    image: "/images/defizer.png",
    tags: ["SaaS", "Analytics", "Automation"],
  },
  {
    title: "IQ Prompt AI",
    description:
      "IQ Prompt AI is an innovative platform that harnesses the power of artificial intelligence to provide users with intelligent prompt engineering and natural language processing capabilities.",
    image: "/images/iq-prompt.png",
    tags: ["NLP", "Prompts", "AI Tools"],
  },
];

const Projects = () => {
  useReveal();
  const { scrollRef, activeIndex, scrollToProject } = useProjectScrollReveal();

  return (
    <div className="projects-page">
      <Navbar />

      <section className="projects-hero">
        <div className="projects-hero-content">
          <p className="projects-subtitle">BOOSTING OUR PROJECTS</p>
          <h1>
            Our Work Speaks <span className="highlight">Louder Than Code</span>
          </h1>
          <p className="projects-description">
            Explore a curated selection of our most impactful projects. From
            AI-driven analytics to immersive mobile experiences, we build
            digital products that define the future.
          </p>

          <div className="project-filters">
            <button type="button" className="filter-btn active">
              All Work
            </button>
            <button type="button" className="filter-btn">
              AI & ML
            </button>
            <button type="button" className="filter-btn">
              Web Apps
            </button>
            <button type="button" className="filter-btn">
              Mobile
            </button>
            <button type="button" className="filter-btn">
              Design Systems
            </button>
          </div>
        </div>
      </section>

      <section className="projects-grid-section">
        <div className="projects-section-header reveal">
          <p className="projects-section-label">PORTFOLIO</p>
          <h2>Our Success Stories</h2>
          <p className="projects-section-desc">
            Scroll through each build — every project animates in as it enters
            your view.
          </p>
        </div>

        <nav className="projects-scroll-nav" aria-label="Project navigation">
          {projectsData.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className={`projects-scroll-nav__dot ${
                activeIndex === index ? "is-active" : ""
              }`}
              aria-label={`Go to ${project.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => scrollToProject(index)}
            >
              <span className="projects-scroll-nav__label">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </nav>

        <div className="projects-scroll" ref={scrollRef}>
          {projectsData.map((project, index) => (
            <article
              key={project.title}
              className={`project-panel ${
                index % 2 === 1 ? "project-panel--flip" : ""
              }`}
              data-index={index}
            >
              <div className="project-panel__inner">
                <div className="project-panel__media">
                  <div className="project-panel__glow" aria-hidden="true" />
                  <div className="project-panel__frame">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="project-panel__copy">
                  <span className="project-panel__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="project-panel__tags">
                    {project.tags.join(" · ")}
                  </p>
                  <h3 className="project-panel__title">{project.title}</h3>
                  <p className="project-panel__desc">{project.description}</p>
                  <div className="project-panel__line" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="project-cta reveal">
        <div className="project-cta-content">
          <h2>Your Project Here?</h2>
          <p>Let's work together on something amazing</p>
          <Link to="/contact" className="cta-btn">
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
