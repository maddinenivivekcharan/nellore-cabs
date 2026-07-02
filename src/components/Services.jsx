import { Phone } from 'lucide-react';
import { PHONE_LINK, services } from '../data/siteData.js';

export default function Services() {
  return (
    <section id="services" className="section section--soft services">
      <div className="container">
        <div className="section-heading">
          <span>Travel Services</span>
          <h2>Cab solutions for every route</h2>
        </div>
        <div className="card-grid">
          {services.map(({ title, description, image, imageMode, icon: Icon }) => (
            <article className="service-card reveal-card" key={title}>
              <div className={`service-card__media${imageMode === 'contain' ? ' service-card__media--contain' : ''}`}>
                <img src={image} alt={title} loading="lazy" />
              </div>
              <div className="service-card__body">
                <span className="service-card__icon">
                  <Icon size={22} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="service-card__call" href={`tel:${PHONE_LINK}`}>
                    <Phone size={16} />
                    Call Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
