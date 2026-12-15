import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { LeafletMap } from '../components/LeafletMap';
import { getDistrictBySlug, getProvinceBySlug, destinations, categories } from '../data';
import { resolveAssetPath } from '../utils/helpers';
import { NotFoundPage } from './NotFoundPage';

export const DistrictPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\.html$/, '');
  const district = getDistrictBySlug(cleanSlug);
  const [selectedCategory, setSelectedCategory] = useState('');

  if (!district) {
    return <NotFoundPage />;
  }

  const province = getProvinceBySlug(district.provinceId);
  const districtDestinations = useMemo(
    () => destinations.filter((d) => d.districtId === district.id),
    [district.id]
  );

  const filteredDestinations = useMemo(() => {
    if (!selectedCategory) return districtDestinations;
    return districtDestinations.filter(
      (d) => d.category === selectedCategory || (d.categories || []).includes(selectedCategory)
    );
  }, [districtDestinations, selectedCategory]);

  return (
    <Layout
      activeNav="provinces"
      title={`${district.name} – Attractions, Hidden Gems & Travel Guide | Visit Sri Lanka`}
      description={district.shortDescription}
    >
      {/* Hero */}
      <section className="sl-hero" style={{ minHeight: '420px' }}>
        <div
          className="sl-hero-bg"
          style={{ backgroundImage: `url('${resolveAssetPath(district.heroImageLocal || district.heroImage)}')` }}
        ></div>
        <div className="sl-hero-overlay"></div>
        <div className="container sl-hero-content">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb bg-transparent p-0 mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
              {province && (
                <li className="breadcrumb-item">
                  <Link to={`/provinces/${province.slug}`} className="text-white-50">{province.name}</Link>
                </li>
              )}
              <li className="breadcrumb-item active text-white" aria-current="page">{district.name}</li>
            </ol>
          </nav>
          <span className="sl-hero-badge">
            {province ? province.name : ''} &bull; Capital: {district.capital} &bull; {districtDestinations.length} Attractions
          </span>
          <h1 className="sl-hero-title">{district.name}</h1>
          <p className="sl-hero-subtitle mb-0">{district.shortDescription}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="sl-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mb-4">
              <h2 className="font-weight-bold mb-3">About {district.name}</h2>
              <p className="lead text-muted">{district.fullDescription}</p>
              <h4 className="font-weight-bold mt-4 mb-2">Geographical Character</h4>
              <p className="text-muted">{district.geographicalCharacter}</p>
            </div>
            <div className="col-lg-4">
              <div className="p-4 bg-light rounded-lg border">
                <h5 className="font-weight-bold mb-3">Local Highlights</h5>
                {district.localFood && (
                  <div className="mb-3">
                    <strong className="d-block small text-uppercase text-muted mb-1">Local Food</strong>
                    <p className="small mb-0">
                      {Array.isArray(district.localFood) ? district.localFood.join(', ') : district.localFood}
                    </p>
                  </div>
                )}
                {district.adventureActivities && district.adventureActivities.length > 0 && (
                  <div>
                    <strong className="d-block small text-uppercase text-muted mb-1">Experiences</strong>
                    <p className="small mb-0">{district.adventureActivities.join(', ')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Destinations */}
      <section className="sl-section bg-light">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
            <h2 className="font-weight-bold mb-2 mb-md-0">
              Attractions in {district.name} ({filteredDestinations.length})
            </h2>
            <select
              className="form-control w-auto"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="row">
            {filteredDestinations.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="sl-section">
        <div className="container">
          <h2 className="font-weight-bold mb-4">Interactive Map of {district.name}</h2>
          <LeafletMap
            destinations={districtDestinations}
            center={[district.latitude, district.longitude]}
            zoom={10}
            height="420px"
            id={`map-district-${district.slug}`}
          />
        </div>
      </section>
    </Layout>
  );
};
