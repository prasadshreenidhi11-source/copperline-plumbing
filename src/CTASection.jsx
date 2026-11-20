import './CTASection.css'

export default function CTASection() {
  return (
    <section className="cta-section" id="contact" aria-labelledby="contact-title">
      <div className="cta-container">
        <span className="cta-eyebrow">WE'RE HERE TO HELP</span>

        <h2 id="contact-title">
          Plumbing problems?
          <br />
          <span>We've got you covered.</span>
        </h2>

        <p>
          From quick repairs to complete installations, trust Copperline to keep
          everything flowing smoothly. Get in touch with our experienced team today.
        </p>

        <div className="cta-actions">
          <a href="tel:0000000000" className="cta-primary-button">
            Call 0000 000 000 <span aria-hidden="true">→</span>
          </a>

          <a href="mailto:hello@example.com" className="cta-secondary-button">
            Email our team
          </a>
        </div>

        <ul className="cta-trust-line">
          <li><span aria-hidden="true">✓</span> Reliable service</li>
          <li><span aria-hidden="true">✓</span> Experienced professionals</li>
          <li><span aria-hidden="true">✓</span> Quality workmanship</li>
        </ul>
      </div>
    </section>
  )
}
