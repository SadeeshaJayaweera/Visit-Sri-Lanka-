import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { provinces } from '../data';

interface HeaderProps {
  activeNav?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeNav = '' }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [provincesOpen, setProvincesOpen] = useState(false);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-dark text-white-50 py-2 d-none d-lg-block" style={{ fontSize: '12px', backgroundColor: '#0f172a' }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <span className="mr-3"><i className="fa fa-compass text-warning mr-1"></i> Sri Lanka Tourism &amp; Travel Discovery</span>
            <span className="text-muted mr-3">|</span>
            <span><i className="fa fa-map-marker text-teal mr-1"></i> 9 Provinces &bull; 25 Districts &bull; 150+ Curated Destinations</span>
          </div>
          <div>
            <Link to="/destinations" className="text-white-50 mr-3 text-decoration-none"><i className="fa fa-search mr-1"></i> Find Places</Link>
            <Link to="/map" className="text-white-50 mr-3 text-decoration-none"><i className="fa fa-map-o mr-1"></i> Island Map</Link>
            <Link to="/itineraries" className="text-white-50 text-decoration-none"><i className="fa fa-calendar mr-1"></i> Itineraries</Link>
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
              <li className={`nav-item ${activeNav === 'destinations' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/destinations" onClick={() => setMenuOpen(false)}>
                  Destinations
                </Link>
              </li>
              <li className={`nav-item ${activeNav === 'map' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/map" onClick={() => setMenuOpen(false)}>
                  Interactive Map
                </Link>
              </li>
              <li className={`nav-item ${activeNav === 'itineraries' ? 'active' : ''}`}>
                <Link className="nav-link sl-nav-link" to="/itineraries" onClick={() => setMenuOpen(false)}>
                  Itineraries
                </Link>
              </li>
              <li className="nav-item ml-lg-3 mt-2 mt-lg-0">
                <Link
                  className="btn btn-teal btn-sm px-3 py-2 text-white font-weight-bold rounded-pill"
                  to="/destinations"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa fa-search mr-1"></i> Explore All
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
