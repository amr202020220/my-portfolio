// src/components/Services.jsx
import "./Services.css";

function Services() {
  return (
    <section id="services" className="services">
      <div className="services-inner">
        <p className="section-eyebrow">How I Can Help</p>

        <h2 className="section-title">
          What I <span>Do</span>
        </h2>

        <p className="services-intro">
          I help individuals and small businesses build modern, fast, and
          responsive websites that clearly present their ideas and services.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Landing Pages</h3>
            <p>
              High-converting landing pages with clear structure, good layout,
              and responsive design for any device.
            </p>
            <ul>
              <li>Clean & modern UI</li>
              <li>Mobile-first layouts</li>
              <li>Fast loading</li>
            </ul>
          </div>

          <div className="service-card">
            <h3>Portfolio Websites</h3>
            <p>
              Personal portfolio sites for developers, designers, and
              freelancers to showcase their work and skills.
            </p>
            <ul>
              <li>Focused on clarity</li>
              <li>Easy navigation</li>
              <li>Highlight your work</li>
            </ul>
          </div>

          <div className="service-card">
            <h3>Frontend UI Implementation</h3>
            <p>
              Turning Figma or design files into pixel-perfect, responsive
              frontend using HTML, CSS, and React.
            </p>
            <ul>
              <li>From design to code</li>
              <li>Reusable components</li>
              <li>Clean, structured code</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
