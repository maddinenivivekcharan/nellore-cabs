import { CheckCircle2 } from 'lucide-react';
import { aboutImage, stats } from '../data/siteData.js';

export default function About() {
  const points = ['Trusted Nellore-based cab service', 'Local, airport, and India-wide trip coverage', 'Clean cars with experienced drivers'];

  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__media">
          <img src={aboutImage} alt="Comfortable cab journey on a scenic road" loading="lazy" />
          <div className="about__badge">
            <strong>24/7</strong>
            <span>Cab support across Nellore</span>
          </div>
        </div>
        <div className="about__content">
          <div className="section-heading section-heading--left">
            <span>Our Story</span>
            <h2>A Nellore cab team built for dependable travel</h2>
          </div>
          <p>
            Nellore Cabs provides dependable cab service for local rides, airport transfers, outstation journeys across
            India, family tours, business travel, and wedding transportation. Our focus is simple: clean vehicles, experienced
            drivers, clear pricing, and timely pickup.
          </p>
          <p>
            Customers choose us for practical route knowledge, polite service, and quick support over phone or WhatsApp.
            Whether you need a comfortable sedan for city travel or a spacious cab for a family route, we help you choose
            the right vehicle for the journey.
          </p>
          <div className="about__points">
            {points.map((point) => (
              <span key={point}>
                <CheckCircle2 size={18} />
                {point}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="container stats-grid">
        {stats.map(([value, label]) => (
          <div className="stat-card" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
