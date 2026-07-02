import { Clock3, MessageCircle, Phone, Sparkles } from 'lucide-react';
import {
  COMPANY_NAME,
  PHONE_DISPLAY,
  PHONE_LINK,
  WHATSAPP_NUMBER,
  hourlyPackages,
  innovaPackages,
  outstationOffers
} from '../data/siteData.js';

const pricingMessage = encodeURIComponent(
  `Hi ${COMPANY_NAME}, I want to know about your local hourly rental packages and outstation offers.`
);

export default function Pricing() {
  return (
    <section id="packages" className="section packages">
      <div className="container">
        <div className="section-heading">
          <span>Fare Packages</span>
          <h2>Clear prices for local and outstation cab plans</h2>
          <p>Choose a local hourly rental package or ask for a special discount quote for longer routes.</p>
        </div>

        <div className="tariff-board reveal-card">
          <div className="tariff-board__shade" />
          <div className="tariff-board__content">
            <div className="tariff-board__top">
              <span className="tariff-board__brand">{COMPANY_NAME}</span>
              <div className="tariff-board__meta">
                <span>
                  <Phone size={16} />
                  {PHONE_DISPLAY}
                </span>
                <span>
                  <Clock3 size={16} />
                  24/7 Service
                </span>
              </div>
            </div>

            <div className="tariff-board__intro">
              <h3>Local hourly sedan rental packages</h3>
              <p>Clear fares for local city rides.</p>
            </div>

            <div className="tariff-table" role="table" aria-label="Local hourly rental package fares">
              <div className="tariff-table__row tariff-table__row--head" role="row">
                <span role="columnheader">Package</span>
                <span role="columnheader">KM</span>
                <span role="columnheader">Fare</span>
                <span role="columnheader">Extra KM</span>
              </div>
              {hourlyPackages.map((item) => (
                <div className="tariff-table__row" role="row" key={item.duration}>
                  <span role="cell">{item.duration}</span>
                  <span role="cell">{item.distance}</span>
                  <strong role="cell">{item.price}</strong>
                  <span role="cell">{item.extra.replace('per extra ', '/')}</span>
                </div>
              ))}
            </div>

            <div className="tariff-board__actions">
              <a className="btn btn--yellow" href={`tel:${PHONE_LINK}`}>
                <Phone size={19} />
                Call Now
              </a>
              <a className="btn btn--whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${pricingMessage}`}>
                <MessageCircle size={19} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="outstation-board">
          <div className="outstation-board__heading">
            <Sparkles size={20} />
            <h3>Outstation special offers</h3>
          </div>
          <div className="outstation-board__grid">
            {outstationOffers.map((offer) => (
              <article className="outstation-offer" key={offer.route}>
                <span>{offer.route}</span>
                <div>
                  <del>{offer.oldPrice}</del>
                  <strong>{offer.newPrice}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="innova-board">
          <div className="innova-board__heading">
            <span>{COMPANY_NAME}</span>
            <h3>Innova Crysta local packages</h3>
            <p>Comfortable 7-seater cab plans for family trips, functions, and local travel.</p>
          </div>
          <div className="innova-board__grid">
            {innovaPackages.map((item) => (
              <article className="innova-package" key={item.duration}>
                <span>{item.duration}</span>
                <strong>{item.distance}</strong>
                <b>{item.price}</b>
                <small>{item.extra}</small>
              </article>
            ))}
          </div>
          <div className="innova-board__actions">
            <a className="btn btn--yellow" href={`tel:${PHONE_LINK}`}>
              <Phone size={18} />
              Call Now
            </a>
            <a className="btn btn--whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${pricingMessage}`}>
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
