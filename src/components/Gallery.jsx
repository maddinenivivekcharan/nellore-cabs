import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { gallery } from '../data/siteData.js';

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-heading">
          <span>Travel Gallery</span>
          <h2>Cab fleet views from every angle</h2>
          <p>Practical sedans and family cabs ready for local rides, airport drops, and long routes.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <button className="gallery-item" type="button" key={image} onClick={() => setActiveImage(image)}>
              <img src={image} alt={`Nellore Cabs gallery vehicle ${index + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {activeImage && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActiveImage(null)}>
          <button className="lightbox__close" type="button" aria-label="Close preview">
            <X size={28} />
          </button>
          <img src={activeImage} alt="Selected Nellore Cabs vehicle preview" onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
