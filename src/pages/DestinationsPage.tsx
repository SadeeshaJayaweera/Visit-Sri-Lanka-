import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { provinces, districts, categories, destinations } from '../data';

export const DestinationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedProvince, setSelectedProvince] = useState(searchParams.get('province') || '');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [onlyHiddenGems, setOnlyHiddenGems] = useState(searchParams.get('gem') === 'true');
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setQuery(qParam);
    const gemParam = searchParams.get('gem');
    if (gemParam === 'true') setOnlyHiddenGems(true);
  }, [searchParams]);

  const availableDistricts = useMemo(() => {
    if (!selectedProvince) return districts;
    return districts.filter((d) => d.provinceId === selectedProvince);
  }, [selectedProvince]);

  const filteredDestinations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      if (selectedProvince && d.provinceId !== selectedProvince) return false;
      if (selectedDistrict && d.districtId !== selectedDistrict) return false;
      if (selectedCategory && d.category !== selectedCategory && !(d.categories || []).includes(selectedCategory)) {
        return false;
      }
      if (onlyPopular && !d.popular) return false;
      if (onlyHiddenGems && !d.hiddenGem) return false;
      if (q) {
        const hay = `${d.name} ${d.shortDescription} ${d.districtId} ${d.provinceId} ${d.category} ${(d.activities || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedProvince, selectedDistrict, selectedCategory, onlyPopular, onlyHiddenGems]);

  const clearFilters = () => {
    setQuery('');
    setSelectedProvince('');
    setSelectedDistrict('');
    setSelectedCategory('');
    setOnlyPopular(false);
    setOnlyHiddenGems(false);
    setSearchParams({});
  };

  return (
    <Layout
      activeNav="destinations"
      title={`Explore Sri Lanka's Destinations | Visit Sri Lanka`}
      description="Search and filter all 151+ tourist destinations across Sri Lanka's 9 provinces and 25 districts."
    >
      <section className="sl-hero" style={{ minHeight: '300px', padding: '60px 0' }}>
        <div
          className="sl-hero-bg"
          style={{ backgroundImage: "url('/img/destinations/sigiriya-rock-fortress.jpg')" }}
        ></div>
        <div className="sl-hero-overlay"></div>
        <div className="container sl-hero-content">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb bg-transparent p-0 mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
              <li className="breadcrumb-item active text-white" aria-current="page">Destinations</li>
            </ol>
          </nav>
          <h1 className="font-weight-bold mb-2 text-white" style={{ fontSize: '2.5rem' }}>
            Explore Sri Lanka&apos;s Destinations
          </h1>
          <p className="lead text-white-50 mb-0">
            Discover 150+ natural attractions, heritage landmarks, wildlife safaris, and secret coves.
          </p>
        </div>
      </section>

      <section className="sl-section bg-light">
        <div className="container">
          <div className="bg-white rounded-lg shadow-sm p-4 border mb-4">
            <div className="row">
              <div className="col-lg-3 col-md-6 mb-3">
                <label className="small font-weight-bold text-muted text-uppercase mb-1">Search by Keyword</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name, activity, tag..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(24);
                  }}
                />
              </div>
              <div className="col-lg-3 col-md-6 mb-3">
                <label className="small font-weight-bold text-muted text-uppercase mb-1">Province</label>
                <select
                  className="form-control"
                  value={selectedProvince}
                  onChange={(e) => {
                    setSelectedProvince(e.target.value);
                    setSelectedDistrict('');
                    setVisibleCount(24);
                  }}
                >
                  <option value="">All Provinces ({provinces.length})</option>
                  {provinces.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-lg-3 col-md-6 mb-3">
                <label className="small font-weight-bold text-muted text-uppercase mb-1">District</label>
                <select
                  className="form-control"
                  value={selectedDistrict}
                  onChange={(e) => {
                    setSelectedDistrict(e.target.value);
                    setVisibleCount(24);
                  }}
                >
                  <option value="">All Districts ({districts.length})</option>
                  {availableDistricts.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-lg-3 col-md-6 mb-3">
                <label className="small font-weight-bold text-muted text-uppercase mb-1">Category</label>
                <select
                  className="form-control"
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setVisibleCount(24);
                  }}
                >
                  <option value="">All Categories ({categories.length})</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-between pt-2 border-top">
              <div className="d-flex flex-wrap align-items-center">
                <label className="d-inline-flex align-items-center mb-0 mr-4 small font-weight-bold" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={onlyPopular}
                    onChange={(e) => setOnlyPopular(e.target.checked)}
                  />
                  Popular Only
                </label>
                <label className="d-inline-flex align-items-center mb-0 mr-4 small font-weight-bold" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={onlyHiddenGems}
                    onChange={(e) => setOnlyHiddenGems(e.target.checked)}
                  />
                  Hidden Gems Only
                </label>
                <button
                  type="button"
                  className="btn btn-link btn-sm text-muted p-0 text-decoration-none"
                  onClick={clearFilters}
                >
                  <i className="fa fa-refresh mr-1"></i> Reset Filters
                </button>
              </div>
              <div className="small font-weight-bold text-dark mt-2 mt-md-0">
                Showing {filteredDestinations.length} of {destinations.length} destinations
              </div>
            </div>
          </div>

          {filteredDestinations.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-lg border">
              <i className="fa fa-compass fa-3x text-muted mb-3"></i>
              <h4>No destinations match your filters</h4>
              <p className="text-muted">Try clearing some filters or searching for another keyword.</p>
              <button type="button" className="btn btn-teal" onClick={clearFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="row">
                {filteredDestinations.slice(0, visibleCount).map((dest) => (
                  <div key={dest.id} className="col-lg-4 col-md-6 mb-4">
                    <DestinationCard dest={dest} />
                  </div>
                ))}
              </div>
              {visibleCount < filteredDestinations.length && (
                <div className="text-center mt-4">
                  <button
                    type="button"
                    className="btn btn-teal btn-lg px-5 rounded-pill"
                    onClick={() => setVisibleCount((c) => c + 24)}
                  >
                    Load More Destinations ({filteredDestinations.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};
