// src/components/Skills.jsx
import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt
} from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiWebpack,
  SiFigma
} from "react-icons/si";

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-inner">

        <p className="section-eyebrow">What I Use</p>
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">

          {/* Core */}
          <div className="skill-card">
            <FaHtml5 />
            <p>HTML5</p>
            <span>Semantic & Accessible</span>
          </div>

          <div className="skill-card">
            <FaCss3Alt />
            <p>CSS3</p>
            <span>Flexbox, Grid, Animations</span>
          </div>

          <div className="skill-card">
            <FaJsSquare />
            <p>JavaScript</p>
            <span>ES6+, DOM, Async</span>
          </div>

          <div className="skill-card">
            <FaReact />
            <p>React</p>
            <span>Hooks, SPA, Components</span>
          </div>

          {/* Tools */}
          <div className="skill-card">
            <SiRedux />
            <p>State Management</p>
            <span>Context API / Redux</span>
          </div>

          <div className="skill-card">
            <FaGitAlt />
            <p>Git & GitHub</p>
            <span>Version Control</span>
          </div>

          <div className="skill-card">
            <SiTailwindcss />
            <p>Styling Tools</p>
            <span>Tailwind / CSS Modules</span>
          </div>

          <div className="skill-card">
            <SiWebpack />
            <p>Build Tools</p>
            <span>Vite / Webpack</span>
          </div>

          <div className="skill-card">
            <SiFigma />
            <p>UI / UX</p>
            <span>Design Interpretation</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
