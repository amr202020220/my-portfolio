// src/components/Contact.jsx
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <p className="section-eyebrow">Get In Touch</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          I&apos;m currently open to frontend opportunities, freelance projects,
          and collaboration. If you think I could help with your website or idea,
          feel free to reach out.
        </p>


        <div className="contact-cards">
          <div className="contact-card">
            <span>📧</span>
            <p>Email</p>
            <a href="mailto:yourname@example.com">
              assaasd8.gmail.com
            </a>
          </div>

          <div className="contact-card">
            <span>📱</span>
            <p>Phone</p>
            <a href="tel:+201234567890">
              +201204017229
            </a>
          </div>
        </div>

        <div className="contact-actions">
          <a
            href="mailto:yourname@example.com"
            className="btn btn-primary"
          >
            Send Email
          </a>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/yourusername/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
