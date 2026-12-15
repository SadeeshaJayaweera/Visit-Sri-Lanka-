import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { DestinationCard } from '../components/DestinationCard';
import { LeafletMap } from '../components/LeafletMap';
import { getDestinationBySlug, getDistrictBySlug, getProvinceBySlug, getCategoryById, destinations } from '../data';
import { resolveAssetPath } from '../utils/helpers';
import { NotFoundPage } from './NotFoundPage';

export const DestinationPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\.html$/, '');
  const dest = getDestinationBySlug(cleanSlug);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!dest) {
    return <NotFoundPage />;
  }

  const district = getDistrictBySlug(dest.districtId);
  const province = getProvinceBySlug(dest.provinceId);
  const category = getCategoryById(dest.category);
  const heroImg = resolveAssetPath(dest.images?.[0]?.imageUrl);

  const nearbyDestinations = useMemo(() => {
    if (dest.nearbyDestinationIds && dest.nearbyDestinationIds.length > 0) {
      return dest.nearbyDestinationIds
        .map((id) => destinations.find((d) => d.id === id || d.slug === id))
        .filter((d): d is NonNullable<typeof d> => Boolean(d))
        .slice(0, 4);
    }
    return destinations
      .filter((d) => d.id !== dest.id && d.districtId === dest.districtId)
      .slice(0, 4);
  }, [dest]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: dest.name,
    description: dest.shortDescription,
    image: heroImg,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: dest.latitude,
      longitude: dest.longitude,
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: province ? province.name : dest.provinceId,
      addressCountry: 'LK',
    },
  };

  return (
    <Layout
      activeNav="destinations"
      title={`${dest.name} – History, Travel Guide & Photos | Visit Sri Lanka`}
      description={dest.shortDescription}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="sl-hero" style={{ minHeight: '480px' }}>
        <div className="sl-hero-bg" style={{ backgroundImage: `url('${heroImg}')` }}></div>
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
              {district && (
                <li className="breadcrumb-item">
                  <Link to={`/districts/${district.slug}`} className="text-white-50">{district.name}</Link>
                </li>
              )}
              <li className="breadcrumb-item active text-white" aria-current="page">{dest.name}</li>
            </ol>
          </nav>

          <span className="sl-hero-badge">
            {category ? category.name : dest.category}
            {dest.hiddenGem ? ' • Hidden Gem' : ''}
          </span>
          <h1 className="sl-hero-title">{dest.name}</h1>
          <p className="sl-hero-subtitle mb-0">{dest.shortDescription}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="sl-section">
        <div className="container">
          <div className="row">
            {/* Left Column */}
            <div className="col-lg-8">
              <div className="mb-5">
                <h2 className="font-weight-bold mb-3">About {dest.name}</h2>
                <p className="text-muted" style={{ fontSize: '16px', lineHeight: 1.8 }}>{dest.fullDescription}</p>
                {dest.historicalBackground && (
                  <>
                    <h4 className="font-weight-bold mt-4 mb-2">Historical &amp; Cultural Background</h4>
                    <p className="text-muted" style={{ lineHeight: 1.75 }}>{dest.historicalBackground}</p>
                  </>
                )}
                {dest.naturalCharacteristics && (
                  <>
                    <h4 className="font-weight-bold mt-4 mb-2">Natural Characteristics</h4>
                    <p className="text-muted" style={{ lineHeight: 1.75 }}>{dest.naturalCharacteristics}</p>
                  </>
                )}
              </div>

              {/* Why You Shouldn't Miss This Place */}
              <div className="p-4 bg-light rounded-lg border mb-5">
                <h3 className="font-weight-bold mb-3 text-teal">
                  <i className="fa fa-star mr-2"></i>Why You Shouldn&apos;t Miss This Place
                </h3>
                <ul className="list-unstyled mb-0">
                  {(dest.reasonsToVisit || []).map((reason, idx) => (
                    <li key={idx} className="mb-2 d-flex align-items-start">
                      <i className="fa fa-check-circle text-teal mr-2 mt-1"></i>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Things to Do */}
              <div className="mb-5">
                <h3 className="font-weight-bold mb-3">Things to Do &amp; Experiences</h3>
                <div className="d-flex flex-wrap">
                  {(dest.activities || []).map((act, idx) => (
                    <span key={idx} className="badge badge-light border px-3 py-2 mr-2 mb-2" style={{ fontSize: '13px' }}>
                      <i className="fa fa-compass text-teal mr-1"></i> {act}
                    </span>
                  ))}
                </div>
              </div>

              {/* Photo Gallery */}
              {dest.images && dest.images.length > 0 && (
                <div className="mb-5">
                  <h3 className="font-weight-bold mb-3">Photo Gallery</h3>
                  <div className="row">
                    {dest.images.map((img, idx) => {
                      const src = resolveAssetPath(img.imageUrl);
                      return (
                        <div key={idx} className="col-md-6 mb-3">
                          <div
                            className="rounded-lg overflow-hidden border shadow-sm"
                            style={{ cursor: 'pointer' }}
                            onClick={() => setLightboxImg(src)}
                          >
                            <img
                              src={src}
                              alt={img.altText || dest.name}
                              className="w-100"
                              style={{ height: '210px', objectFit: 'cover' }}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                            {(img.caption || img.photographer) && (
                              <div className="p-2 bg-white small text-muted">
                                {img.caption && <div className="text-dark font-weight-bold">{img.caption}</div>}
                                {img.photographer && <div>Photo: {img.photographer}</div>}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Travel Tips */}
              {dest.travelTips && dest.travelTips.length > 0 && (
                <div className="p-4 bg-white rounded-lg border shadow-sm mb-5">
                  <h4 className="font-weight-bold mb-3"><i className="fa fa-lightbulb-o text-warning mr-2"></i>Practical Travel Tips</h4>
                  <ul className="mb-0 pl-3">
                    {dest.travelTips.map((tip, idx) => (
                      <li key={idx} className="text-muted mb-2">{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="col-lg-4">
              <div className="p-4 bg-white rounded-lg border shadow-sm mb-4">
                <h5 className="font-weight-bold mb-3">Visitor Information</h5>
                <ul className="list-unstyled mb-0 small">
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>District:</strong> {district ? <Link to={`/districts/${district.slug}`}>{district.name}</Link> : dest.districtId}
                  </li>
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>Province:</strong> {province ? <Link to={`/provinces/${province.slug}`}>{province.name}</Link> : dest.provinceId}
                  </li>
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>Best Time to Visit:</strong> {dest.bestTimeToVisit}
                  </li>
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>Recommended Duration:</strong> {dest.visitingDuration}
                  </li>
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>Entrance Fees:</strong> {dest.entranceInformation || 'Check locally before visiting'}
                  </li>
                  <li className="mb-2 pb-2 border-bottom">
                    <strong>Opening Hours:</strong> {dest.openingHours || 'Check locally before visiting'}
                  </li>
                  <li className="mb-3">
                    <strong>GPS Coordinates:</strong> {dest.latitude.toFixed(4)}, {dest.longitude.toFixed(4)}
                  </li>
                </ul>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${dest.latitude},${dest.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-teal btn-block font-weight-bold"
                >
                  <i className="fa fa-map-marker mr-2"></i>Open in Google Maps
                </a>
              </div>

              <div className="bg-white rounded-lg border shadow-sm p-3">
                <h6 className="font-weight-bold mb-2">Location Map</h6>
                <LeafletMap
                  destinations={[dest]}
                  center={[dest.latitude, dest.longitude]}
                  zoom={12}
                  height="260px"
                  id={`map-dest-${dest.slug}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Places */}
      {nearbyDestinations.length > 0 && (
        <section className="sl-section bg-light">
          <div className="container">
            <h3 className="font-weight-bold mb-4">Nearby Places to Explore</h3>
            <div className="row">
              {nearbyDestinations.map((nd) => (
                <div key={nd.id} className="col-lg-3 col-md-6 mb-4">
                  <DestinationCard dest={nd} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="position-fixed w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ top: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.88)', zIndex: 9999 }}
          onClick={() => setLightboxImg(null)}
        >
          <img
            src={lightboxImg}
            alt={dest.name}
            style={{ maxWidth: '90%', maxHeight: '88vh', borderRadius: '8px' }}
          />
        </div>
      )}
    </Layout>
  );
};
