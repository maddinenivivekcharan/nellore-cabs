import { MessageCircle, Phone } from 'lucide-react';
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_NUMBER, heroBadges, heroSlides } from '../data/siteData.js';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__slider" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div className={`hero__slide hero__slide--${index + 1}`} key={slide.title}>
            <img className="hero__image" src={slide.image} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} />
            <div className="hero__quote">
              <small>{slide.title}</small>
              <span>{slide.quote}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="hero__overlay" />
      <div className="container hero__content">
        <div className="hero__copy">
          <span className="eyebrow">Trusted by travelers from Nellore</span>
          <h1>{COMPANY_NAME}</h1>
          <h2>Premium Cab Service Across India</h2>
          <p>
            Local Rides <span /> Airport Transfers <span /> Outstation Trips
          </p>
          <a className="hero__phone" href={`tel:${PHONE_LINK}`}>
            <Phone size={22} />
            {PHONE_DISPLAY}
          </a>
          <div className="hero__actions">
            <a className="btn btn--yellow" href={`tel:${PHONE_LINK}`}>
              <Phone size={20} />
              CALL NOW
            </a>
            <a
              className="btn btn--whatsapp"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Nellore Cabs, I need a cab. Please share availability and fare details.')}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={20} />
              WHATSAPP
            </a>
          </div>
          <div className="hero__badges">
            {heroBadges.map(({ icon: Icon, text }) => (
              <span key={text}>
                <Icon size={17} />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
