import { Clock3, MapPin, Phone, Route } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_LINK } from '../data/siteData.js';

export default function PromoPoster() {
  return (
    <section className="section promo-poster-section">
      <div className="container">
        <div className="promo-poster">
          <div className="promo-poster__copy">
            <span className="promo-poster__pill">24/7 Service Available</span>
            <h2>Nellore Cabs</h2>
            <p>Local and outstation drop service with clean cars and quick support.</p>
            <a href={`tel:${PHONE_LINK}`}>
              <Phone size={20} />
              Call Now {PHONE_DISPLAY}
            </a>
          </div>

          <div className="promo-poster__car" aria-hidden="true">
            <img
              src="/images/promo/poster-car.png"
              alt=""
              loading="lazy"
            />
          </div>

          <div className="promo-poster__rates" aria-label="Local and outstation drop starting fare">
            <div>
              <MapPin size={34} />
              <span>5 kilometres</span>
              <strong>₹300</strong>
            </div>
            <div>
              <Route size={34} />
              <span>extra kilometres</span>
              <strong>₹30</strong>
            </div>
            <div>
              <Clock3 size={34} />
              <span>available</span>
              <strong>24/7</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
