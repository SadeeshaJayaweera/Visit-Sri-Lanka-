import React, { useState, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { LeafletMap } from '../components/LeafletMap';
import { destinations, categories } from '../data';

export const MapPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const filtered = useMemo(() => {
    if (!selectedCategory) return destinations;
    return destinations.filter(
      (d) => d.category === selectedCategory || (d.categories || []).includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <Layout
      activeNav="map"
      title="Interactive Sri Lanka Tourism Map | Visit Sri Lanka"
      description="Explore all 151+ tourist destinations across Sri Lanka on an interactive GIS map with category filters."
    >
      <section className="py-4 bg-white border-bottom">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center">
          <div>
            <h1 className="h3 font-weight-bold mb-1">Interactive Sri Lanka Map</h1>
            <p className="text-muted small mb-2 mb-md-0">
              Showing <strong>{filtered.length}</strong> verified destinations across all 9 provinces
            </p>
          </div>
          <select
            className="form-control w-auto"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories ({destinations.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="py-4 bg-light">
        <div className="container">
          <div className="bg-white p-2 rounded-lg border shadow-sm">
            <LeafletMap destinations={filtered} center={[7.8731, 80.7718]} zoom={8} height="72vh" id="master-sl-map" />
          </div>
        </div>
      </section>
    </Layout>
  );
};
