import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_LINK, WHATSAPP_NUMBER } from '../data/siteData.js';

export default function FloatingButtons() {
  return (
    <div className="floating-buttons" aria-label="Quick contact buttons">
      <a className="floating-buttons__call" href={`tel:${PHONE_LINK}`} aria-label="Call Nellore Cabs">
        <Phone size={24} />
      </a>
      <a
        className="floating-buttons__whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Nellore Cabs"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
