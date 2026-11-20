
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  UsersRound,
  Star,
  ArrowRight,
} from "lucide-react";
import "./TestimonialsSection.css";

const testimonials = [
  {
    quote:
      "Copperline’s team was professional, efficient and friendly. Our plumbing issue was fixed quickly, and the service was outstanding!",
    name: "Sarah Mitchell",
    location: "Melbourne, VIC",
    initials: "SM",
  },
  {
    quote:
      "Highly recommend Copperline! Reliable service, great communication and excellent workmanship.",
    name: "David Thompson",
    location: "Sydney, NSW",
    initials: "DT",
  },
  {
    quote:
      "From booking to final check, everything was seamless. The plumber was knowledgeable and very respectful.",
    name: "Emily Parker",
    location: "Brisbane, QLD",
    initials: "EP",
  },
  {
    quote:
      "The team arrived on time, explained everything clearly and fixed our leaking pipe without any hassle.",
    name: "Michael Roberts",
    location: "Perth, WA",
    initials: "MR",
  },
  {
    quote:
      "Excellent workmanship and genuinely friendly service. Our new tap installation looks fantastic.",
    name: "Olivia Bennett",
    location: "Adelaide, SA",
    initials: "OB",
  },
  {
    quote:
      "Quick, professional and dependable. Copperline made our hot water problem easy to deal with.",
    name: "James Wilson",
    location: "Canberra, ACT",
    initials: "JW",
  },
];

const stats = [
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Satisfaction Guarantee",
  },
  {
    icon: UsersRound,
    value: "120K+",
    label: "Happy Customers",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Customer Rating",
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [animation, setAnimation] = useState("visible");

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimation("exit");

      setTimeout(() => {
        setStartIndex((current) => (current + 3) % testimonials.length);
        setAnimation("enter");

        setTimeout(() => {
          setAnimation("visible");
        }, 850);
      }, 700);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const visibleTestimonials = [
    testimonials[startIndex],
    testimonials[(startIndex + 1) % testimonials.length],
    testimonials[(startIndex + 2) % testimonials.length],
  ];

  return (
    <section className="testimonials-section">
      <video
        className="testimonials-background-video"
        src="/videos/fourth.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      <div className="testimonials-video-overlay" />

      <div className="testimonials-container">
        <div className="testimonials-heading">
          <div className="testimonials-eyebrow">
            <span />
            WHAT OUR CLIENTS SAY
            <span />
          </div>

          <h2>
            Trusted by Homeowners
            <br />
            Across the <span>Community</span>
          </h2>

          <p>Real people. Real experiences. Lasting trust.</p>
        </div>

        <div className={`testimonials-grid ${animation}`}>
          {visibleTestimonials.map((testimonial, index) => (
            <article
              className="testimonial-card"
              key={`${startIndex}-${index}`}
            >
              <div className="testimonial-quote-mark">“</div>

              <p className="testimonial-quote">
                {testimonial.quote}
              </p>

              <div className="testimonial-card-divider" />

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.initials}
                </div>

                <div className="testimonial-author-info">
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.location}</span>

                  <div className="testimonial-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials-section-divider" />

        <div className="testimonials-bottom">
          <div className="testimonials-stats">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div className="testimonial-stat" key={stat.label}>
                  <Icon className="testimonial-stat-icon" strokeWidth={1.7} />

                  <div>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <a href="#more-testimonials" className="testimonials-button">
            Read More Testimonials
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
