import React from 'react';
import { Link } from 'react-router-dom';
import { provinces } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer className="sl-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <h4 className="text-white font-weight-bold mb-3">
              <i className="fa fa-leaf text-success mr-2"></i>Visit Sri Lanka
            </h4>
            <p className="text-muted pr-lg-4">
              Your official independent discovery platform covering all 9 provinces, 25 districts, and over 150
              curated natural attractions, cultural monuments, wildlife reserves, and hidden gems across the Pearl of
              the Indian Ocean.
            </p>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5>All 9 Provinces</h5>
            <ul className="list-unstyled">
              {provinces.map((pr) => (
                <li key={pr.id}>
                  <Link to={`/provinces/${pr.slug}`}>
                    <i className="fa fa-angle-right mr-2 text-teal"></i>
                    {pr.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5>Popular Districts</h5>
            <ul className="list-unstyled">
              <li><Link to="/districts/colombo"><i className="fa fa-angle-right mr-2"></i>Colombo District</Link></li>
              <li><Link to="/districts/kandy"><i className="fa fa-angle-right mr-2"></i>Kandy District</Link></li>
              <li><Link to="/districts/galle"><i className="fa fa-angle-right mr-2"></i>Galle District</Link></li>
              <li><Link to="/districts/matale"><i className="fa fa-angle-right mr-2"></i>Matale (Sigiriya)</Link></li>
              <li><Link to="/districts/nuwara-eliya"><i className="fa fa-angle-right mr-2"></i>Nuwara Eliya</Link></li>
              <li><Link to="/districts/badulla"><i className="fa fa-angle-right mr-2"></i>Badulla (Ella)</Link></li>
              <li><Link to="/districts/jaffna"><i className="fa fa-angle-right mr-2"></i>Jaffna District</Link></li>
              <li><Link to="/districts/trincomalee"><i className="fa fa-angle-right mr-2"></i>Trincomalee District</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Discovery Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/destinations"><i className="fa fa-compass mr-2"></i>All Places</Link></li>
              <li><Link to="/map"><i className="fa fa-map mr-2"></i>Interactive Map</Link></li>
              <li><Link to="/itineraries"><i className="fa fa-calendar mr-2"></i>Itineraries</Link></li>
              <li><Link to="/admin"><i className="fa fa-cog mr-2"></i>Content Explorer</Link></li>
            </ul>
          </div>
        </div>

        {/* Trust & Platform Commitment Badges Strip */}
        <div className="sl-footer-badges">
          <div className="sl-footer-badge-item">
            <i className="fa fa-unlock-alt"></i>
            <span>100% Free &amp; Open Access</span>
          </div>
          <div className="sl-footer-badge-item">
            <i className="fa fa-map-marker"></i>
            <span>Verified GPS Coordinates</span>
          </div>
          <div className="sl-footer-badge-item">
            <i className="fa fa-shield"></i>
            <span>Zero Paid Sponsorships</span>
          </div>
          <div className="sl-footer-badge-item">
            <i className="fa fa-camera"></i>
            <span>Authentic Place Photography</span>
          </div>
        </div>

        <div className="sl-footer-bottom text-center">
          <p className="mb-2 text-muted">
            &copy; 2026 <strong className="text-white font-weight-600">Visit Sri Lanka Discovery Platform</strong> &bull;
            Developed by{' '}
            <a href="https://www.sadeeshajayaweera.dev/" target="_blank" rel="noopener noreferrer">
              Sadeesha Jayaweera
            </a>
          </p>
          <p className="mb-0 text-muted sl-footer-attribution">
            Photographs via Unsplash &amp; Wikimedia Commons contributors under open educational &amp; creative commons
            licenses.
          </p>
        </div>
      </div>
    </footer>
  );
};
