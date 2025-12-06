// src/components/About.jsx
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        {/* الشمال - النص */}
        <div className="about-text">
          <p className="section-eyebrow">Who I Am</p>

          <h2>
            About <span>Me</span>
          </h2>

          <p className="about-description">
            I&apos;m a frontend web developer who loves turning ideas into
            clean, modern, and responsive interfaces. I focus on building
            websites that not only look good, but are fast, accessible, and
            easy to use.
          </p>

          <p className="about-description subtle">
            I enjoy working on landing pages, portfolios, dashboards, and small
            web apps using React, JavaScript, HTML, and CSS. I&apos;m always
            improving my skills and I care a lot about details, structure, and
            writing maintainable code.
          </p>

          <div className="about-highlights">
            <div>
              <strong>1+ </strong>
              <span>Year learning & building</span>
            </div>
            <div>
              <strong>10+ </strong>
              <span>Frontend projects</span>
            </div>
            <div>
              <strong>Available</strong>
              <span>for remote & freelance</span>
            </div>
          </div>
        </div>

        {/* اليمين - كارت إنفو */}
        <div className="about-card">
          <ul>
            <li>
              <span>🎯</span>
              Focused on clean UI and UX
            </li>
            <li>
              <span>⚡</span>
              Reliable, on-time delivery
            </li>
            <li>
              <span>📱</span>
              Fully responsive layouts
            </li>
            <li>
              <span>🤝</span>
              Open to collaboration & feedback
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
