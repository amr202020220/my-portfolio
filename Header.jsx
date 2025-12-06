// src/components/Header.jsx
import "./Header.css";

function Header() {
  return (
    <section id="home" className="hero">
      {/* خلفية جلو متحركة بسيطة */}
      <div className="hero-glow" />

      <div className="hero-inner">
        {/* النص - الشمال */}
        <div className="hero-text">
          <p className="hero-tagline">Frontend Web Developer</p>

          <h1 className="hero-title">
            Hi, I&apos;m <span>Amr Shabaan</span>
          </h1>

          <p className="hero-subtitle">
            I craft modern, responsive interfaces and delightful user
            experiences using <strong>React</strong> and modern JavaScript.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Let&apos;s Talk
            </a>
          </div>

          <div className="hero-meta">
            <span>React</span>
            <span>JavaScript (ES6+)</span>
            <span>SPA / SPA Routing</span>
          </div>
        </div>

        {/* الصورة - اليمين */}
        <div className="hero-visual">
          <div className="hero-orb" />
          <div className="hero-image-wrapper">
            <div className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
