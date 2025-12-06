// src/components/Projects.jsx
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <p className="section-eyebrow">Selected Work</p>

        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <p className="projects-intro">
          Here are some of the projects I&apos;ve built to practice and apply
          my frontend skills using React, JavaScript, and modern UI techniques.
        </p>

        <div className="projects-grid">
          {/* Project 1 */}
          <article className="project-card">
            <div className="project-tag">React • SPA</div>
            <h3>Personal Portfolio</h3>
            <p>
              A modern, responsive portfolio website to showcase my skills,
              projects, and contact information with smooth UI and animations.
            </p>

            <ul className="project-tech">
              <li>React</li>
              <li>CSS3</li>
              <li>Responsive Design</li>
            </ul>

            <div className="project-links">
              <a href="https://github.com/amr202020220/my-portfolio" className="btn btn-primary" target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href="#" className="btn btn-outline" target="_blank" rel="noreferrer">
                View Code
              </a>
            </div>
          </article>

          {/* Project 2 */}
          <article className="project-card">
            <div className="project-tag">JavaScript • API</div>
            <h3>Landing-Page</h3>
            <p>
              A simple and clean weather application that fetches real-time data
              from an API and displays it with a user-friendly interface.
            </p>

            <ul className="project-tech">
              <li>JavaScript</li>
              <li>REST API</li>
              <li>HTML5 &amp; CSS3</li>
            </ul>

            <div className="project-links">
              <a href="https://github.com/amr202020220/Landing-Page-" className="btn btn-primary" target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href="#" className="btn btn-outline" target="_blank" rel="noreferrer">
                View Code
              </a>
            </div>
          </article>

          {/* Project 3 */}
          <article className="project-card">
            <div className="project-tag">React • UI</div>
            <h3>Dashboard UI</h3>
            <p>
              A responsive dashboard layout with reusable components, cards,
              and charts to explore layout, structure, and UI consistency.
            </p>

            <ul className="project-tech">
              <li>React</li>
              <li>CSS Grid &amp; Flexbox</li>
              <li>UI Components</li>
            </ul>

            <div className="project-links">
              <a href="#" className="btn btn-primary" target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href="#" className="btn btn-outline" target="_blank" rel="noreferrer">
                View Code
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Projects;
