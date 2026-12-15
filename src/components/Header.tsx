import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { provinces, districts } from '../data';

interface HeaderProps {
  activeNav?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeNav = '' }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [provincesOpen, setProvincesOpen] = useState(false);
  const [districtsOpen, setDistrictsOpen] = useState(false);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="py-2 d-none d-lg-block" style={{ fontSize: '12px', backgroundColor: '#0f172a', color: '#cbd5e1' }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <span className="mr-3"><i className="fa fa-compass text-warning mr-1"></i> Sri Lanka Tourism &amp; Travel Discovery</span>
            <span className="mr-3" style={{ color: '#475569' }}>|</span>
            <span><i className="fa fa-map-marker text-teal mr-1"></i> 9 Provinces &bull; 25 Districts &bull; 150+ Curated Destinations</span>
          </div>
          <div>
            <Link to="/destinations" className="mr-3 text-decoration-none" style={{ color: '#e2e8f0' }}><i className="fa fa-search mr-1"></i> Find Places</Link>
            <Link to="/map" className="mr-3 text-decoration-none" style={{ color: '#e2e8f0' }}><i className="fa fa-map-o mr-1"></i> Island Map</Link>
            <Link to="/itineraries" className="text-decoration-none" style={{ color: '#e2e8f0' }}><i className="fa fa-calendar mr-1"></i> Itineraries</Link>
          </div>
        </div>
      </div>

      <header className="sl-navbar sticky-top">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-light px-0">
            <Link className="navbar-brand sl-brand" to="/" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-leaf text-success mr-2"></i>
              <span className="text-teal font-weight-bold">Visit Sri Lanka</span>
              <span className="text-warning font-weight-bold">.</span>
            </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="slMainNav">
            <ul className="navbar-nav ml-auto align-items-lg-center">
              <li className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/" onClick={() => setMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li className={`nav-item ${activeNav === 'destinations' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/destinations" onClick={() => setMenuOpen(false)}>
                  Destinations
                </Link>
              </li>
              <li className={`nav-item dropdown ${activeNav === 'provinces' ? 'active' : ''} ${provincesOpen ? 'show' : ''}`}>
                <a
                  className="nav-link sl-nav-link dropdown-toggle"
                  href="#provinces-menu"
                  id="provincesDropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded={provincesOpen}
                  onClick={(e) => {
                    e.preventDefault();
                    setProvincesOpen((prev) => !prev);
                    setDistrictsOpen(false);
                  }}
                >
                  Provinces
                </a>
                <div
                  className={`dropdown-menu shadow border-0 rounded-lg py-2 ${provincesOpen ? 'show' : ''}`}
                  aria-labelledby="provincesDropdown"
                >
                  {provinces.map((pr) => (
                    <Link
                      key={pr.id}
                      className="dropdown-item py-2"
                      to={`/provinces/${pr.slug}`}
                      onClick={() => {
                        setMenuOpen(false);
                        setProvincesOpen(false);
                      }}
                    >
                      {pr.name}
                    </Link>
                  ))}
                </div>
              </li>
              <li className={`nav-item dropdown ${districtsOpen ? 'show' : ''}`}>
                <a
                  className="nav-link sl-nav-link dropdown-toggle"
                  href="#districts-menu"
                  id="districtsDropdown"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded={districtsOpen}
                  onClick={(e) => {
                    e.preventDefault();
                    setDistrictsOpen((prev) => !prev);
                    setProvincesOpen(false);
                  }}
                >
                  Districts
                </a>
                <div
                  className={`dropdown-menu shadow border-0 rounded-lg py-2 ${districtsOpen ? 'show' : ''}`}
                  aria-labelledby="districtsDropdown"
                  style={{ maxHeight: '360px', overflowY: 'auto' }}
                >
                  {districts.map((dt) => (
                    <Link
                      key={dt.id}
                      className="dropdown-item py-1"
                      to={`/districts/${dt.slug}`}
                      onClick={() => {
                        setMenuOpen(false);
                        setDistrictsOpen(false);
                      }}
                    >
                      {dt.name}
                    </Link>
                  ))}
                </div>
              </li>
              <li className={`nav-item ${activeNav === 'itineraries' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/itineraries" onClick={() => setMenuOpen(false)}>
                  Itineraries
                </Link>
              </li>
              <li className={`nav-item ${activeNav === 'map' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/map" onClick={() => setMenuOpen(false)}>
                  Map
                </Link>
              </li>
              <li className="nav-item ml-lg-3 mt-2 mt-lg-0">
                <Link
                  className="btn btn-teal btn-sm px-3 py-2 text-white font-weight-bold"
                  style={{ borderRadius: '8px' }}
                  to="/destinations"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa fa-compass mr-1"></i> Explore All
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
    </>
  );
};
