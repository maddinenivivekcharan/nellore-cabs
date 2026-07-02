import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EMAIL, LOCATION, MAP_QUERY, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_NUMBER } from '../data/siteData.js';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__panel">
          <div className="section-heading section-heading--left">
            <span>Quick Contact</span>
            <h2>Speak with us and plan your cab instantly</h2>
            <p>Speak directly with us for vehicle availability, pickup timing, and route pricing.</p>
          </div>
          <div className="contact-list">
            <div>
              <span className="contact-icon">
                <Phone size={22} />
              </span>
              <p>
                Phone
                <strong>{PHONE_DISPLAY}</strong>
              </p>
            </div>
            <div>
              <span className="contact-icon">
                <MessageCircle size={22} />
              </span>
              <p>
                WhatsApp
                <strong>{PHONE_DISPLAY}</strong>
              </p>
            </div>
            <div>
              <span className="contact-icon">
                <Mail size={22} />
              </span>
              <p>
                Email
                <strong>{EMAIL}</strong>
              </p>
            </div>
            <div>
              <span className="contact-icon">
                <MapPin size={22} />
              </span>
              <p>
                Service Area
                <strong>{LOCATION}</strong>
              </p>
            </div>
          </div>
          <div className="contact__actions">
            <a className="btn btn--primary" href={`tel:${PHONE_LINK}`}>
              <Phone size={18} />
              Call Now
            </a>
            <a className="btn btn--whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
        <iframe
          className="map"
          title="Nellore Cabs service area map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
        />
      </div>
    </section>
  );
}
