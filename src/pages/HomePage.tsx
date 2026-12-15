import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { provinces, districts, categories, destinations } from '../data';
import { resolveAssetPath } from '../utils/helpers';

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.shortDescription.toLowerCase().includes(q) ||
          d.districtId.toLowerCase().includes(q) ||
          d.provinceId.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery]);

  const popularDestinations = useMemo(() => destinations.filter((d) => d.popular).slice(0, 8), []);
  const hiddenGems = useMemo(() => destinations.filter((d) => d.hiddenGem).slice(0, 4), []);
  const beaches = useMemo(() => destinations.filter((d) => d.categories?.includes('beaches')).slice(0, 4), []);
  const heritage = useMemo(
    () =>
      destinations
        .filter((d) => d.categories?.includes('historical-sites') || d.categories?.includes('ancient-cities'))
        .slice(0, 4),
    []
  );
  const wildlife = useMemo(
    () =>
      destinations
        .filter((d) => d.categories?.includes('wildlife-safari') || d.categories?.includes('national-parks'))
        .slice(0, 4),
    []
  );
  const mountainsWaterfalls = useMemo(
    () =>
      destinations
        .filter((d) => d.categories?.includes('mountains') || d.categories?.includes('waterfalls'))
        .slice(0, 4),
    []
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/destinations');
    }
  };

  return (
    <Layout activeNav="home">
      {/* 1. HERO SECTION */}
      <section className="sl-hero">
        <div
          className="sl-hero-bg"
          style={{ backgroundImage: "url('/img/destinations/sigiriya-rock-fortress.jpg')" }}
        ></div>
        <div className="sl-hero-overlay"></div>
        <div className="container sl-hero-content">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10">
              <span className="sl-hero-badge">
                THE WONDER OF ASIA
              </span>
              <h1 className="sl-hero-title">Discover the Wonder of Sri Lanka</h1>
              <p className="sl-hero-subtitle">
                From golden beaches and mist-covered mountains to ancient kingdoms and breathtaking wildlife, explore an
                island filled with unforgettable experiences.
              </p>

              {/* Hero Search Box */}
              <div className="sl-hero-search-wrap position-relative">
                <form className="sl-hero-search-form" onSubmit={handleSearchSubmit}>
                  <i className="fa fa-search sl-search-icon"></i>
                  <input
                    type="text"
                    id="sl-hero-search-input"
                    className="form-control sl-search-input"
                    placeholder="Search destinations, beaches, waterfalls, temples, wildlife... (e.g. Ella, Sigiriya, Mirissa)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </form>

                {searchResults.length > 0 && (
                  <div className="sl-search-dropdown shadow-lg rounded-lg bg-white text-left mt-2 p-2 position-absolute w-100" style={{ zIndex: 50 }}>
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        to={`/places/${item.slug}`}
                        className="d-flex align-items-center p-2 rounded text-decoration-none text-dark hover-bg-light"
                      >
                        <img
                          src={resolveAssetPath(item.images?.[0]?.imageUrl)}
                          alt={item.name}
                          style={{ width: '48px', height: '36px', objectFit: 'cover', borderRadius: '6px' }}
                          className="mr-3"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="font-weight-bold" style={{ fontSize: '14px' }}>{item.name}</div>
                          <div className="text-muted" style={{ fontSize: '12px' }}>{item.districtId} &bull; {item.category}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                <div className="sl-quick-tags mt-3">
                  <span className="text-white-50 mr-2 small font-weight-bold">Popular:</span>
                  {['Sigiriya', 'Ella', 'Galle Fort', 'Beaches', 'Waterfalls', 'Wildlife Safaris', 'Kandy'].map((tag) => (
                    <Link
                      key={tag}
                      to={`/destinations?q=${encodeURIComponent(tag)}`}
                      className="sl-quick-tag"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-4 d-flex flex-wrap justify-content-center align-items-center">
                <a href="#provinces-section" className="btn btn-teal btn-lg px-4 mr-3 mb-2 font-weight-bold" style={{ borderRadius: '8px' }}>
                  <i className="fa fa-map-o mr-2"></i>Discover Provinces
                </a>
                <Link to="/destinations" className="btn btn-lg px-4 mb-2 text-white font-weight-bold" style={{ backgroundColor: '#d97706', borderRadius: '8px' }}>
                  <i className="fa fa-compass mr-2"></i>Explore 150+ Places
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING STATS BAR */}
      <section className="container position-relative" style={{ marginTop: '-56px', zIndex: 25 }}>
        <div className="bg-white rounded-lg shadow-lg p-4 border" style={{ backgroundColor: '#ffffff', borderRadius: '14px' }}>
          <div className="row text-center">
            <div className="col-6 col-md-3 mb-3 mb-md-0 border-right">
              <div className="h2 font-weight-bold text-teal mb-1">9</div>
              <div className="small text-muted font-weight-bold text-uppercase" style={{ letterSpacing: '0.5px' }}>Provinces Covered</div>
            </div>
            <div className="col-6 col-md-3 mb-3 mb-md-0 border-right">
              <div className="h2 font-weight-bold text-teal mb-1">25</div>
              <div className="small text-muted font-weight-bold text-uppercase" style={{ letterSpacing: '0.5px' }}>Districts Detailed</div>
            </div>
            <div className="col-6 col-md-3 border-right">
              <div className="h2 font-weight-bold text-teal mb-1">{destinations.length}</div>
              <div className="small text-muted font-weight-bold text-uppercase" style={{ letterSpacing: '0.5px' }}>Curated Destinations</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="h2 font-weight-bold text-teal mb-1">8</div>
              <div className="small text-muted font-weight-bold text-uppercase" style={{ letterSpacing: '0.5px' }}>UNESCO World Heritage Sites</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE BY PROVINCE */}
      <section id="provinces-section" className="sl-section bg-light">
        <div className="container">
          <div className="sl-section-header text-center">
            <span className="sl-section-eyebrow">Geographical Discovery</span>
            <h2 className="sl-section-title">Explore Sri Lanka by Province</h2>
            <p className="sl-section-subtitle">
              All 9 provinces of Sri Lanka, each with distinct landscapes, heritage, climate, and local experiences.
            </p>
          </div>
          <div className="row">
            {provinces.map((pr) => (
              <div key={pr.id} className="col-lg-4 col-md-6 mb-4">
                <Link to={`/provinces/${pr.slug}`} className="sl-province-card text-decoration-none">
                  <img
                    src={resolveAssetPath(pr.heroImageLocal || pr.heroImage)}
                    alt={pr.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="sl-province-overlay">
                    <span className="sl-province-meta">
                      <i className="fa fa-map-o mr-1"></i> {pr.districts.length} Districts &bull; {pr.capital}
                    </span>
                    <h3>{pr.name}</h3>
                    <p>{pr.shortDescription}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE ALL 25 DISTRICTS */}
      <section className="sl-section">
        <div className="container">
          <div className="sl-section-header text-center">
            <span className="sl-section-eyebrow">Complete Administrative Coverage</span>
            <h2 className="sl-section-title">Explore All 25 Districts</h2>
            <p className="sl-section-subtitle">
              Every single district in Sri Lanka has its own dedicated travel portal, attractions, and local guides.
            </p>
          </div>
          <div className="row">
            {districts.map((dt) => (
              <div key={dt.id} className="col-lg-3 col-md-4 col-sm-6 mb-3">
                <Link
                  to={`/districts/${dt.slug}`}
                  className="d-flex align-items-center p-3 bg-white rounded-lg border shadow-sm text-decoration-none text-dark sl-district-pill"
                >
                  <img
                    src={resolveAssetPath(dt.heroImageLocal || dt.heroImage)}
                    alt={dt.name}
                    style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }}
                    className="mr-3 flex-shrink-0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="overflow-hidden">
                    <div className="font-weight-bold text-truncate" style={{ fontSize: '15px' }}>{dt.name}</div>
                    <div className="text-muted small text-truncate">{dt.capital}</div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MOST POPULAR DESTINATIONS */}
      <section className="sl-section bg-light">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="sl-section-eyebrow">Traveler Favorites</span>
              <h2 className="sl-section-title mb-1">Most Popular Destinations</h2>
            </div>
            <Link to="/destinations" className="btn btn-outline-teal btn-sm rounded-pill px-3 mt-2 mt-md-0">
              View All {destinations.length} Places <i className="fa fa-arrow-right ml-1"></i>
            </Link>
          </div>
          <div className="row">
            {popularDestinations.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HIDDEN GEMS */}
      <section className="sl-section">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="sl-section-eyebrow">Off The Beaten Path</span>
              <h2 className="sl-section-title mb-1">Hidden Gems of Sri Lanka</h2>
            </div>
            <Link to="/destinations?gem=true" className="btn btn-outline-teal btn-sm rounded-pill px-3 mt-2 mt-md-0">
              Discover More Gems <i className="fa fa-diamond ml-1"></i>
            </Link>
          </div>
          <div className="row">
            {hiddenGems.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THEMED COLLECTIONS: BEACHES, HERITAGE, WILDLIFE, MOUNTAINS */}
      <section className="sl-section bg-light">
        <div className="container">
          <div className="sl-section-header text-center">
            <span className="sl-section-eyebrow">Curated Experiences</span>
            <h2 className="sl-section-title">Beaches, Heritage, Wildlife &amp; Highlands</h2>
          </div>

          <h4 className="font-weight-bold mb-3"><i className="fa fa-sun-o text-warning mr-2"></i>Beautiful Beaches</h4>
          <div className="row mb-5">
            {beaches.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>

          <h4 className="font-weight-bold mb-3"><i className="fa fa-university text-info mr-2"></i>Historical &amp; Cultural Heritage</h4>
          <div className="row mb-5">
            {heritage.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>

          <h4 className="font-weight-bold mb-3"><i className="fa fa-paw text-success mr-2"></i>Wildlife &amp; National Parks</h4>
          <div className="row mb-5">
            {wildlife.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>

          <h4 className="font-weight-bold mb-3"><i className="fa fa-tint text-primary mr-2"></i>Mountains &amp; Waterfalls</h4>
          <div className="row">
            {mountainsWaterfalls.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BEST PLACES TO VISIT BY SEASON */}
      <section className="sl-section">
        <div className="container">
          <div className="sl-section-header text-center">
            <span className="sl-section-eyebrow">Monsoon &amp; Climate Guide</span>
            <h2 className="sl-section-title">Best Places to Visit by Season</h2>
            <p className="sl-section-subtitle">
              Sri Lanka enjoys two distinct monsoon seasons, meaning there is always a sunny coast to explore year-round.
            </p>
          </div>
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <span className="badge badge-teal px-3 py-2 mb-3">December – April</span>
                <h4 className="font-weight-bold">West, South Coast &amp; Hill Country</h4>
                <p className="text-muted">
                  Ideal dry weather for Colombo, Galle, Mirissa, Unawatuna, Yala National Park, Kandy, Nuwara Eliya,
                  and Ella. Calm seas for whale watching and surfing.
                </p>
                <Link to="/provinces/southern-province" className="font-weight-bold text-teal">
                  Explore Southern Province &rarr;
                </Link>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <span className="badge badge-info px-3 py-2 mb-3">May – September</span>
                <h4 className="font-weight-bold">East Coast, Cultural Triangle &amp; North</h4>
                <p className="text-muted">
                  Peak sunshine for Trincomalee, Nilaveli, Pasikudah, Arugam Bay surf season, Jaffna, Anuradhapura,
                  Polonnaruwa, and the Minneriya Elephant Gathering.
                </p>
                <Link to="/provinces/eastern-province" className="font-weight-bold text-teal">
                  Explore Eastern Province &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRAVEL PLANNING INFORMATION */}
      <section className="sl-section bg-light">
        <div className="container">
          <div className="sl-section-header text-center">
            <span className="sl-section-eyebrow">Practical Essentials</span>
            <h2 className="sl-section-title">Essential Travel Planning Information</h2>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <i className="fa fa-plane fa-2x text-teal mb-3"></i>
                <h5 className="font-weight-bold">Visa &amp; Entry</h5>
                <p className="text-muted small mb-0">
                  Most international travelers require an Electronic Travel Authorization (ETA) prior to arrival at
                  Bandaranaike International Airport (CMB).
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <i className="fa fa-train fa-2x text-teal mb-3"></i>
                <h5 className="font-weight-bold">Scenic Transport</h5>
                <p className="text-muted small mb-0">
                  Sri Lanka Railways connects Colombo, Kandy, Ella, and Badulla through one of the world&apos;s most
                  scenic highland train routes.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <i className="fa fa-money fa-2x text-teal mb-3"></i>
                <h5 className="font-weight-bold">Currency &amp; Payments</h5>
                <p className="text-muted small mb-0">
                  The local currency is the Sri Lankan Rupee (LKR). Cards are accepted in cities, while cash is essential
                  for rural shops and tuk-tuks.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm h-100">
                <i className="fa fa-calendar-check-o fa-2x text-teal mb-3"></i>
                <h5 className="font-weight-bold">Curated Itineraries</h5>
                <p className="text-muted small mb-2">
                  Explore 3-day to 21-day routes and themed journeys across the island.
                </p>
                <Link to="/itineraries" className="font-weight-bold text-teal small">
                  View Itineraries &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
