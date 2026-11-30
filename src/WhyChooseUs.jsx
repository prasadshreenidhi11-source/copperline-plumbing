
import React from 'react';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  return (
    <section className="cl-why-choose-us" id="why-choose-us">
      <div className="cl-why-choose-us-container">

        <div className="cl-why-choose-us-header">
          <p className="cl-why-choose-us-eyebrow">WHY COPPERLINE</p>
          <h2>
  Why <span>Choose Us</span>
</h2>
          <p>Reliable plumbing. Professional care. Quality you can trust.</p>
        </div>

        <div className="cl-why-choose-us-layout">

          <div className="cl-why-choose-us-cards">
            <div className="cl-choose-card">
              <h3 className="cl-choose-card__title">Reliable Service</h3>
              <p className="cl-choose-card__desc">
                Dependable plumbing support, punctual service and prompt solutions
                whenever you need us.
              </p>
            </div>

            <div className="cl-choose-card">
              <h3 className="cl-choose-card__title">Experienced Plumbers</h3>
              <p className="cl-choose-card__desc">
                Skilled professionals delivering expert repairs, installations
                and plumbing solutions with precision.
              </p>
            </div>
          </div>

          <div className="cl-why-choose-us-image">
            <img
              src="/images/plumb.png"
              alt="Professional plumbers representing Copperline"
              className="cl-why-choose-us-img"
            />
          </div>

          <div className="cl-why-choose-us-cards">
            <div className="cl-choose-card">
              <h3 className="cl-choose-card__title">Quality Materials</h3>
              <p className="cl-choose-card__desc">
                We use dependable, high-quality materials to deliver durable
                repairs and lasting plumbing results.
              </p>
            </div>

            <div className="cl-choose-card">
              <h3 className="cl-choose-card__title">Customer Care</h3>
              <p className="cl-choose-card__desc">
                Clear communication, honest quotes and friendly support
                throughout every stage of your service.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
