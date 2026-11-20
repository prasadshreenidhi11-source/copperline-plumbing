
import "./CTASection.css";

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <span className="cta-eyebrow">WE'RE HERE TO HELP</span>

        <h2>
          Plumbing Problems?
          <br />
          <span>We've Got You Covered.</span>
        </h2>

        <p>
          From quick repairs to complete installations, trust
          Copperline to keep everything flowing smoothly.
          Get in touch with our experienced team today.
        </p>

        <div className="cta-actions">
          <a href="/contact" className="cta-primary-button">
            Book a Service <span>→</span>
          </a>

          <a href="tel:+61000000000" className="cta-secondary-button">
            Call Our Team
          </a>
        </div>

        <div className="cta-trust-line">
          <span>✓</span> Reliable Service
          <span className="cta-trust-dot">•</span>
          <span>✓</span> Experienced Professionals
          <span className="cta-trust-dot">•</span>
          <span>✓</span> Quality Workmanship
        </div>
      </div>
    </section>
  );
}
