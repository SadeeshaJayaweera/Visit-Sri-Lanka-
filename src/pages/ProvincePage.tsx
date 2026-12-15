import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { LeafletMap } from '../components/LeafletMap';
import { getProvinceBySlug, districts, destinations, provinces } from '../data';
import { resolveAssetPath } from '../utils/helpers';
import { NotFoundPage } from './NotFoundPage';

export const ProvincePage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\.html$/, '');
  const province = getProvinceBySlug(cleanSlug);

  if (!province) {
    return <NotFoundPage />;
  }

  const provinceDistricts = districts.filter((d) => d.provinceId === province.id);
  const provinceDestinations = destinations.filter((d) => d.provinceId === province.id);
  const relatedProvinces = provinces.filter((p) => p.id !== province.id).slice(0, 3);

  return (
    <Layout
      activeNav="provinces"
      title={`${province.name} – Travel Guide, Districts & Attractions | Visit Sri Lanka`}
      description={province.shortDescription}
    >
      {/* Hero */}
      <section className="sl-hero" style={{ minHeight: '460px' }}>
        <div
          className="sl-hero-bg"
          style={{ backgroundImage: `url('${resolveAssetPath(province.heroImageLocal || province.heroImage)}')` }}
        ></div>
        <div className="sl-hero-overlay"></div>
        <div className="container sl-hero-content">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb bg-transparent p-0 mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
              <li className="breadcrumb-item active text-white" aria-current="page">{province.name}</li>
            </ol>
          </nav>
          <span className="sl-hero-badge">
            Capital: {province.capital} &bull; {provinceDistricts.length} Districts &bull; {provinceDestinations.length} Destinations
          </span>
          <h1 className="sl-hero-title">{province.name}</h1>
          <p className="sl-hero-subtitle mb-0">{province.shortDescription}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="sl-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mb-4">
              <h2 className="font-weight-bold mb-3">Overview &amp; Character</h2>
              <p className="lead text-muted">{province.fullDescription}</p>
              <h4 className="font-weight-bold mt-4 mb-2">Geographical Characteristics</h4>
              <p className="text-muted">
                {typeof province.geographicalInformation === 'string'
                  ? province.geographicalInformation
                  : `${(province.geographicalInformation as any).terrain} — ${(province.geographicalInformation as any).climate}`}
              </p>
              <h4 className="font-weight-bold mt-4 mb-2">Cultural &amp; Historical Significance</h4>
              <p className="text-muted">{province.culturalSignificance}</p>
              <h4 className="font-weight-bold mt-4 mb-2">Natural Attractions</h4>
              <p className="text-muted">{province.naturalAttractionsSummary}</p>
            </div>
            <div className="col-lg-4">
              <div className="p-4 bg-light rounded-lg border">
                <h5 className="font-weight-bold mb-3">Province Quick Facts</h5>
                <ul className="list-unstyled mb-0">
                  <li className="mb-2"><strong>Capital:</strong> {province.capital}</li>
                  <li className="mb-2"><strong>Area:</strong> {province.areaKm2.toLocaleString()} km&sup2;</li>
                  <li className="mb-2"><strong>Suggested Duration:</strong> {province.suggestedDuration}</li>
                  <li className="mb-2"><strong>Best Time to Visit:</strong> {province.bestTimeToVisit}</li>
                  <li className="mb-0"><strong>Sinhala / Tamil:</strong> {province.sinhalaName} / {province.tamilName}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Districts */}
      <section className="sl-section bg-light">
        <div className="container">
          <h2 className="font-weight-bold mb-4">Districts in {province.name}</h2>
          <div className="row">
            {provinceDistricts.map((dt) => (
              <div key={dt.id} className="col-lg-4 col-md-6 mb-4">
                <div className="sl-card">
                  <div className="sl-card-img-wrap">
                    <img
                      src={resolveAssetPath(dt.heroImageLocal || dt.heroImage)}
                      alt={dt.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <span className="sl-card-badge">{dt.capital}</span>
                  </div>
                  <div className="sl-card-body">
                    <h3 className="sl-card-title">{dt.name}</h3>
                    <p className="sl-card-desc">{dt.shortDescription}</p>
                    <div className="sl-card-footer">
                      <span className="sl-card-meta">{dt.areaKm2.toLocaleString()} km&sup2;</span>
                      <Link to={`/districts/${dt.slug}`} className="btn btn-teal btn-sm">
                        Explore District <i className="fa fa-arrow-right ml-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="sl-section">
        <div className="container">
          <h2 className="font-weight-bold mb-4">Top Destinations in {province.name} ({provinceDestinations.length})</h2>
          <div className="row">
            {provinceDestinations.map((dest) => (
              <div key={dest.id} className="col-lg-3 col-md-6 mb-4">
                <DestinationCard dest={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="sl-section bg-light">
        <div className="container">
          <h2 className="font-weight-bold mb-4">Interactive Map of {province.name}</h2>
          <LeafletMap
            destinations={provinceDestinations}
            center={[province.latitude, province.longitude]}
            zoom={9}
            height="420px"
            id={`map-${province.slug}`}
          />
        </div>
      </section>

      {/* Related Provinces */}
      <section className="sl-section">
        <div className="container">
          <h3 className="font-weight-bold mb-4">Explore Other Provinces</h3>
          <div className="row">
            {relatedProvinces.map((pr) => (
              <div key={pr.id} className="col-md-4 mb-3">
                <Link to={`/provinces/${pr.slug}`} className="sl-province-card text-decoration-none" style={{ height: '220px' }}>
                  <img src={resolveAssetPath(pr.heroImageLocal || pr.heroImage)} alt={pr.name} loading="lazy" referrerPolicy="no-referrer" />
                  <div className="sl-province-overlay">
                    <h3>{pr.name}</h3>
                    <p>{pr.districts.length} Districts</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
