import React from 'react';
import './WhyChooseUs.css';

const FEATURES = [
  {
    title: 'Reliable Service',
    desc: 'Dependable plumbing support, punctual service and prompt solutions whenever you need us.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="12 8 12 12 14.5 13.5" />
      </svg>
    ),
  },
  {
    title: 'Quality Materials',
    desc: 'We use dependable, high-quality materials to deliver durable repairs and lasting plumbing results.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Experienced Plumbers',
    desc: 'Skilled professionals delivering expert repairs, installations and plumbing solutions with precision.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    title: 'Customer Care',
    desc: 'Clear communication, honest quotes and friendly support throughout every stage of your service.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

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
          <div className="cl-why-choose-us-image">
            <img
              src="/images/plumb.png"
              alt="Professional plumbers representing Copperline"
              className="cl-why-choose-us-img"
            />
          </div>

          <div className="cl-why-choose-us-grid">
            {FEATURES.map(({ title, desc, icon }) => (
              <div className="cl-choose-card" key={title}>
                <div className="cl-choose-card__top">
                  <h3 className="cl-choose-card__title">{title}</h3>
                  <span className="cl-choose-card__icon">{icon}</span>
                </div>
                <p className="cl-choose-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
