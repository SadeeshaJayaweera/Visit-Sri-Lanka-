import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ProvincePage } from './pages/ProvincePage';
import { DistrictPage } from './pages/DistrictPage';
import { DestinationPage } from './pages/DestinationPage';
import { MapPage } from './pages/MapPage';
import { ItinerariesPage } from './pages/ItinerariesPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations.html" element={<Navigate to="/destinations" replace />} />
        <Route path="/provinces/:slug" element={<ProvincePage />} />
        <Route path="/districts/:slug" element={<DistrictPage />} />
        <Route path="/places/:slug" element={<DestinationPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/map.html" element={<Navigate to="/map" replace />} />
        <Route path="/itineraries" element={<ItinerariesPage />} />
        <Route path="/itineraries.html" element={<Navigate to="/itineraries" replace />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/index.html" element={<Navigate to="/admin" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
