import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useVault } from '../context/VaultContext';
import Breadcrumb from '../components/shared/Breadcrumb';
import './SearchResults.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { searchDocuments } = useVault();

  const results = searchDocuments(query);

  const getCategoryInfo = (category) => {
    switch (category) {
      case 'legalDocuments':
        return { label: 'Essential Legal Documents', path: '/legal-documents', icon: '📋' };
      case 'financialDocuments':
        return { label: 'Financial Documents', path: '/financial-documents', icon: '💰' };
      case 'digitalAssets':
        return { label: 'Digital Identity & Assets', path: '/digital-assets', icon: '💻' };
      default:
        return { label: 'Documents', path: '/dashboard', icon: '📄' };
    }
  };

  return (
    <div className="search-results-page">
      <Breadcrumb 
        items={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Search Results' }
        ]} 
      />

      <div className="search-header">
        <h1>Search Results</h1>
        <p>
          {results.length > 0 
            ? `Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
            : `No results found for "${query}"`
          }
        </p>
      </div>

      {results.length > 0 ? (
        <div className="results-list">
          {results.map((result) => {
            const categoryInfo = getCategoryInfo(result.category);
            return (
              <Link 
                key={`${result.category}-${result.key}`}
                to={`${categoryInfo.path}/${result.key}`}
                className="result-card"
              >
                <div className="result-icon">{categoryInfo.icon}</div>
                <div className="result-content">
                  <h3>{result.title}</h3>
                  <span className="result-category">{categoryInfo.label}</span>
                  <div className="result-meta">
                    <span className={`result-status ${result.completed ? 'completed' : 'pending'}`}>
                      {result.completed ? 'Completed' : 'Not Started'}
                    </span>
                    {result.lastUpdated && (
                      <span className="result-date">
                        Updated {new Date(result.lastUpdated).toLocaleDateString()}
                      </span>
                    )}
                    {result.files && result.files.length > 0 && (
                      <span className="result-files">
                        {result.files.length} file{result.files.length !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
                <svg className="result-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h2>No documents found</h2>
          <p>Try adjusting your search terms or browse our categories:</p>
          <div className="category-links">
            <Link to="/legal-documents" className="category-link">
              <span className="link-icon">📋</span>
              Essential Legal Documents
            </Link>
            <Link to="/financial-documents" className="category-link">
              <span className="link-icon">💰</span>
              Financial Documents
            </Link>
            <Link to="/digital-assets" className="category-link">
              <span className="link-icon">💻</span>
              Digital Identity & Assets
            </Link>
          </div>
        </div>
      )}

      <div className="search-tips">
        <h3>Search Tips</h3>
        <ul>
          <li>Search by document name (e.g., "will", "passport", "insurance")</li>
          <li>Search by category (e.g., "legal", "financial", "digital")</li>
          <li>Search by content you've entered in documents</li>
        </ul>
      </div>
    </div>
  );
};

export default SearchResults;
