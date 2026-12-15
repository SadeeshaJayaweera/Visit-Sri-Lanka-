import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { provinces } from '../data';

export const NotFoundPage: React.FC = () => {
  return (
    <Layout
      title="Page Not Found | Visit Sri Lanka Discovery Platform"
      description="The requested tourism destination or guide could not be located."
    >
      <section className="py-5" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
        <div className="container text-center py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="p-4 p-md-5 bg-white rounded-lg shadow-sm border">
                <span className="badge badge-pill badge-warning px-3 py-2 text-uppercase mb-3" style={{ fontSize: '13px', fontWeight: 700 }}>
                  404 Error
                </span>
                <h1 className="font-weight-bold text-dark mb-3">Destination Not Found</h1>
                <p className="lead text-muted mb-4">
                  It looks like you&apos;ve wandered off the marked trail. The page or attraction you are looking for has
                  either moved or doesn&apos;t exist.
                </p>
                <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
                  <Link to="/" className="btn btn-teal btn-lg px-4 mr-2 mb-2">
                    <i className="fa fa-home mr-2"></i>Return Home
                  </Link>
                  <Link to="/destinations" className="btn btn-outline-dark btn-lg px-4 mr-2 mb-2">
                    <i className="fa fa-compass mr-2"></i>All 151 Destinations
                  </Link>
                  <Link to="/map" className="btn btn-outline-teal btn-lg px-4 mb-2">
                    <i className="fa fa-map mr-2"></i>Interactive Map
                  </Link>
                </div>
                <hr className="my-4" />
                <h6 className="text-uppercase text-muted font-weight-bold mb-3" style={{ fontSize: '12px', letterSpacing: '1px' }}>
                  Quick Jump to Provinces
                </h6>
                <div className="d-flex flex-wrap justify-content-center">
                  {provinces.map((pr) => (
                    <Link key={pr.id} to={`/provinces/${pr.slug}`} className="badge badge-light border p-2 m-1 text-dark">
                      {pr.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
