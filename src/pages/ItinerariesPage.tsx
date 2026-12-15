import React from 'react';
import { Layout } from '../components/Layout';
import { itineraries } from '../data';
import { resolveAssetPath } from '../utils/helpers';

export const ItinerariesPage: React.FC = () => {
  return (
    <Layout
      activeNav="itineraries"
      title="Curated Sri Lanka Travel Itineraries & Routes | Visit Sri Lanka"
      description="Explore 3-day to 21-day Sri Lanka itineraries and themed journeys including Cultural Triangle, Wildlife Safari, and Southern Coast."
    >
      <section className="sl-page-hero" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0f766e 100%)', padding: '70px 0 50px', color: '#fff' }}>
        <div className="container text-center">
          <span className="badge badge-pill badge-light px-3 py-2 text-teal font-weight-bold mb-3">
            Trip Planning
          </span>
          <h1 className="font-weight-bold mb-3 text-white">Recommended Sri Lanka Itineraries</h1>
          <p className="lead text-white-50 mx-auto" style={{ maxWidth: '700px' }}>
            Suggested multi-day routes and themed journeys to help you plan an unforgettable adventure across the island.
          </p>
        </div>
      </section>

      <section className="sl-section bg-light">
        <div className="container">
          <h2 className="font-weight-bold mb-4">Itineraries by Duration ({itineraries.durationItineraries.length})</h2>
          <div className="row mb-5">
            {itineraries.durationItineraries.map((it) => (
              <div key={it.id} className="col-lg-4 col-md-6 mb-4">
                <div className="sl-card h-100">
                  {it.heroImage && (
                    <div className="sl-card-img-wrap">
                      <img src={resolveAssetPath(it.heroImage)} alt={it.title} loading="lazy" referrerPolicy="no-referrer" />
                      <span className="sl-card-badge">{it.duration}</span>
                    </div>
                  )}
                  <div className="sl-card-body">
                    <h3 className="sl-card-title">{it.title}</h3>
                    <p className="sl-card-desc">{it.description || it.overview || it.tagline}</p>
                    {it.highlights && (
                      <ul className="small text-muted pl-3 mb-0">
                        {it.highlights.slice(0, 3).map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-weight-bold mb-4">Themed Journeys ({itineraries.themedItineraries.length})</h2>
          <div className="row">
            {itineraries.themedItineraries.map((it) => (
              <div key={it.id} className="col-lg-3 col-md-6 mb-4">
                <div className="sl-card h-100">
                  {it.heroImage && (
                    <div className="sl-card-img-wrap">
                      <img src={resolveAssetPath(it.heroImage)} alt={it.title} loading="lazy" referrerPolicy="no-referrer" />
                      <span className="sl-card-badge">{it.duration}</span>
                    </div>
                  )}
                  <div className="sl-card-body">
                    <h3 className="sl-card-title">{it.title}</h3>
                    <p className="sl-card-desc">{it.description || it.overview || it.tagline}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
