import './Footer.css'

// All business details below are placeholders for a demo brand.
export default function Footer() {
  return (
    <footer className="cl-footer">
      <div className="cl-footer__inner">
        <div className="cl-footer__panel">
          <div className="cl-footer__top">
            <div className="cl-footer__lead">
              <p className="ds-eyebrow">
                <span aria-hidden="true" />
                Copperline Plumbing Co.
              </p>

              <p className="cl-footer__title">
                Plumbing you can <em>count on.</em>
              </p>

              <p className="cl-footer__sub">
                Upfront prices, licensed plumbers and tidy work on every visit.
              </p>

              <div className="cl-footer__actions">
                <a className="cl-footer__btn cl-footer__btn--solid" href="tel:0000000000">
                  Call 0000 000 000 <span aria-hidden="true">→</span>
                </a>
                <a className="cl-footer__btn" href="mailto:hello@example.com">
                  Email us
                </a>
              </div>
            </div>

            <div className="cl-footer__cols">
              <nav className="cl-footer__col" aria-label="Explore">
                <h3>Explore</h3>
                <a href="#why">Why Copperline</a>
                <a href="#services">What we do</a>
                <a href="#reviews">Reviews</a>
                <a href="#contact">Contact</a>
              </nav>

              <nav className="cl-footer__col" aria-label="Services">
                <h3>Services</h3>
                <a href="#services">Taps</a>
                <a href="#services">Bathtubs</a>
                <a href="#services">Pipes</a>
                <a href="#services">Geysers</a>
              </nav>

              <div className="cl-footer__col">
                <h3>Visit</h3>
                <address>
                  Unit 0, 00 Example Street
                  <br />
                  Your Suburb 0000
                </address>
                <p>
                  Mon to Fri 7am to 6pm
                  <br />
                  Sat 8am to 12pm
                </p>
              </div>
            </div>
          </div>

          <p className="cl-footer__legal">
            <span>© 2026 Copperline Plumbing Co. Licence no. 000000.</span>
            <span>Demo site. All business details are placeholders.</span>
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </div>

      <p className="cl-footer__word" aria-hidden="true">
        copperline
      </p>
    </footer>
  )
}
