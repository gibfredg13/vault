import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import LegalDocuments from './pages/LegalDocuments';
import FinancialDocuments from './pages/FinancialDocuments';
import DigitalAssets from './pages/DigitalAssets';
import DocumentDetail from './pages/DocumentDetail';
import SuccessionPlanning from './pages/SuccessionPlanning';
import SearchResults from './pages/SearchResults';
import Legacy from './pages/Legacy';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      {/* Hidden admin route - access via /admin-config */}
      <Route path="/admin-config" element={<AdminPanel />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/legal-documents" element={<LegalDocuments />} />
        <Route path="/legal-documents/:docKey" element={<DocumentDetail category="legalDocuments" />} />
        <Route path="/financial-documents" element={<FinancialDocuments />} />
        <Route path="/financial-documents/:docKey" element={<DocumentDetail category="financialDocuments" />} />
        <Route path="/digital-assets" element={<DigitalAssets />} />
        <Route path="/digital-assets/:docKey" element={<DocumentDetail category="digitalAssets" />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="/succession" element={<SuccessionPlanning />} />
        <Route path="/search" element={<SearchResults />} />
      </Route>
    </Routes>
  );
}

export default App;
