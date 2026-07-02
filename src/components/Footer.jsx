import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_NAME, EMAIL, LOCATION, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_NUMBER, navLinks, services } from '../data/siteData.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a className="logo logo--footer" href="#home">
            <img className="logo__image" src="/images/nellore-cabs-logo.png" alt="" />
            <span>
              <strong>{COMPANY_NAME}</strong>
              <small>Trusted travel</small>
            </span>
          </a>
          <p>
            Your trusted travel partner in Nellore for local rides, airport transfers, outstation journeys across
            India, weddings, tours, and corporate travel.
          </p>
          <div className="socials" aria-label="Social links">
            <a href={`tel:${PHONE_LINK}`} aria-label="Call Nellore Cabs">
              <Phone size={18} />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} aria-label="WhatsApp Nellore Cabs" target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email Nellore Cabs">
              <Mail size={18} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <Facebook size={18} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <Instagram size={18} />
            </a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#gallery">Gallery</a>
        </div>
        <div>
          <h3>Services</h3>
          {services.map((service) => (
            <a key={service.title} href="#services">
              {service.title}
            </a>
          ))}
        </div>
        <div>
          <h3>Contact Information</h3>
          <p>
            <MapPin size={17} />
            {LOCATION}
          </p>
          <p>
            <Phone size={17} />
            {PHONE_DISPLAY}
          </p>
          <p>
            <Mail size={17} />
            {EMAIL}
          </p>
        </div>
      </div>
      <div className="container footer__routes">
        <h3>Popular Cab Services & Routes</h3>
        <p>
          Nellore taxi service - Nellore to Tirupati cab - Nellore to Chennai taxi - Airport cab Nellore - Innova
          rental Nellore - Sedan hire Nellore - Wedding transportation - Corporate cab service - Local city rides -
          India outstation cab routes.
        </p>
      </div>
      <div className="container footer__bottom">
        <span>Copyright 2026 Nellore Cabs. All rights reserved.</span>
        <span>Safe - Fast - Reliable cab service across India.</span>
      </div>
    </footer>
  );
}
