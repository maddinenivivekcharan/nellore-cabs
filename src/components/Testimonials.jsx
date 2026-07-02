import { Star, UserRound } from 'lucide-react';
import { testimonials } from '../data/siteData.js';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-heading">
          <span>Rider Feedback</span>
          <h2>Real words from recent travelers</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <div className="testimonial-card__head">
                <span>
                  <UserRound size={24} />
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <small>Verified customer</small>
                </div>
              </div>
              <div className="stars" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p>"{item.review}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
