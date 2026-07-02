import { whyChoose } from '../data/siteData.js';

export default function WhyChoose() {
  return (
    <section id="why-choose" className="section why">
      <div className="container">
        <div className="section-heading">
          <span>Why Riders Prefer Us</span>
          <h2>Built for safe, clear, and reliable cab travel</h2>
        </div>
        <div className="why-grid">
          {whyChoose.map(({ title, text, icon: Icon }) => (
            <article className="why-card" key={title}>
              <span className="icon-box">
                <Icon size={24} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
