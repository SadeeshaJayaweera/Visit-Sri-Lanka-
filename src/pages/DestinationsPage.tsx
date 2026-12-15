import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { provinces, districts, categories, destinations } from '../data';

export const DestinationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedProvince, setSelectedProvince] = useState(searchParams.get('province') || '');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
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
      if (onlyHiddenGems && !d.hiddenGem) return false;
      if (q) {
        const hay = `${d.name} ${d.shortDescription} ${d.districtId} ${d.provinceId} ${d.category} ${(d.activities || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedProvince, selectedDistrict, selectedCategory, onlyHiddenGems]);

  const clearFilters = () => {
    setQuery('');
    setSelectedProvince('');
    setSelectedDistrict('');
    setSelectedCategory('');
    setOnlyHiddenGems(false);
    setSearchParams({});
  };

  return (
    <Layout
      activeNav="destinations"
      title={`Explore All ${destinations.length} Destinations in Sri Lanka | Visit Sri Lanka`}
      description="Search and filter all 151+ tourist destinations across Sri Lanka's 9 provinces and 25 districts."
    >
      <section className="sl-page-hero" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0f766e 100%)', padding: '70px 0 50px', color: '#fff' }}>
        <div className="container text-center">
          <span className="badge badge-pill badge-light px-3 py-2 text-teal font-weight-bold mb-3">
            Master Destination Directory
          </span>
          <h1 className="font-weight-bold mb-3">Explore All {destinations.length} Destinations</h1>
          <p className="lead text-white-50 mx-auto" style={{ maxWidth: '700px' }}>
            Filter by province, district, attraction category, or keyword to discover beaches, ancient cities,
            waterfalls, wildlife parks, and hidden gems.
          </p>
        </div>
      </section>

      <section className="py-4 bg-white border-bottom sticky-top" style={{ top: '68px', zIndex: 20 }}>
        <div className="container">
          <div className="row g-2 align-items-center">
            <div className="col-lg-3 col-md-6 mb-2 mb-lg-0">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name or keyword..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(24);
                }}
              />
            </div>
            <div className="col-lg-2 col-md-6 mb-2 mb-lg-0">
              <select
                className="form-control"
                value={selectedProvince}
                onChange={(e) => {
                  setSelectedProvince(e.target.value);
                  setSelectedDistrict('');
                  setVisibleCount(24);
                }}
              >
                <option value="">All 9 Provinces</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="col-lg-2 col-md-6 mb-2 mb-lg-0">
              <select
                className="form-control"
                value={selectedDistrict}
                onChange={(e) => {
                  setSelectedDistrict(e.target.value);
                  setVisibleCount(24);
                }}
              >
                <option value="">All 25 Districts</option>
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="col-lg-2 col-md-6 mb-2 mb-lg-0">
              <select
                className="form-control"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setVisibleCount(24);
                }}
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="col-lg-3 col-md-12 d-flex align-items-center justify-content-lg-end">
              <div className="custom-control custom-switch mr-3">
                <input
                  type="checkbox"
                  className="custom-control-input"
                  id="hiddenGemsSwitch"
                  checked={onlyHiddenGems}
                  onChange={(e) => setOnlyHiddenGems(e.target.checked)}
                />
                <label className="custom-control-label small font-weight-bold" htmlFor="hiddenGemsSwitch">
                  Hidden Gems
                </label>
              </div>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={clearFilters}>
                Clear
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="sl-section bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <p className="mb-0 text-muted">
              Showing <strong className="text-dark">{Math.min(visibleCount, filteredDestinations.length)}</strong> of{' '}
              <strong className="text-dark">{filteredDestinations.length}</strong> matching destinations
            </p>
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
                  <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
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
