import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { destinations, provinces, districts } from '../data';
import { formatDistrictName } from '../utils/helpers';

export const AdminPage: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.slug.toLowerCase().includes(q) ||
        d.districtId.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <Layout
      title="Content Explorer & Database Inspector | Visit Sri Lanka"
      description="Inspect all 151 destinations, 25 districts, and 9 provinces in the Visit Sri Lanka database."
    >
      <section className="py-5 bg-light">
        <div className="container">
          <div className="mb-4">
            <h1 className="h2 font-weight-bold mb-1">Platform Content Explorer</h1>
            <p className="text-muted mb-0">
              Live TypeScript database inspector for all provinces, districts, and curated destinations.
            </p>
          </div>

          <div className="card p-3 mb-4 shadow-sm border-0">
            <div className="row align-items-center">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by destination name, slug, or district..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-md-6 text-md-right text-muted small mt-2 mt-md-0">
                Showing: <strong className="text-dark">{filtered.length}</strong> / {destinations.length} &bull; Provinces:{' '}
                <strong className="text-dark">{provinces.length}</strong> &bull; Districts:{' '}
                <strong className="text-dark">{districts.length}</strong>
              </div>
            </div>
          </div>

          <div className="card shadow-sm border-0 rounded-lg overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="thead-dark">
                  <tr>
                    <th>#</th>
                    <th>Destination Name / Slug</th>
                    <th>District</th>
                    <th>Category</th>
                    <th>Coordinates</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d, idx) => (
                    <tr key={d.id}>
                      <td>{idx + 1}</td>
                      <td>
                        <div className="font-weight-bold">{d.name}</div>
                        <div className="small text-muted">{d.slug}</div>
                      </td>
                      <td>{formatDistrictName(d.districtId)}</td>
                      <td><span className="badge badge-info">{d.category}</span></td>
                      <td className="small text-muted">{d.latitude.toFixed(4)}, {d.longitude.toFixed(4)}</td>
                      <td>
                        <Link to={`/places/${d.slug}`} className="btn btn-sm btn-outline-teal">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
