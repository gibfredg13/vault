import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useVault } from '../context/VaultContext';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumb from '../components/shared/Breadcrumb';
import DocumentCard from '../components/shared/DocumentCard';
import './CategoryPage.css';

const DigitalAssets = () => {
  const { documents, calculateProgress } = useVault();
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const progress = calculateProgress('digitalAssets');
  const digitalDocs = documents.digitalAssets;

  // Group documents by subcategory with translation keys
  const documentGroups = {
    'group.accountAccess': ['onlineAccounts', 'emailCredentials', 'passwords', 'authenticatorKeys'],
    'group.socialCommunication': ['socialMedia', 'onlineContacts'],
    'group.devicesBackup': ['mobileBackup'],
    'group.digitalProperty': ['domainNames', 'digitalMedia', 'onlinePurchases', 'bookmarks'],
    'group.cryptocurrency': ['cryptoWallets', 'cryptoRecovery', 'cryptoExchanges'],
  };

  const filteredDocs = Object.entries(digitalDocs).filter(([key, doc]) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
      (filter === 'completed' && doc.completed) || 
      (filter === 'pending' && !doc.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="category-page">
      <Breadcrumb 
        items={[
          { label: t('nav.dashboard'), path: '/dashboard' },
          { label: t('category.digitalAssets') }
        ]} 
      />

      <div className="category-header digital-header">
        <div className="category-header-content">
          <div className="category-icon-large">💻</div>
          <div>
            <h1>{t('category.digitalAssets')}</h1>
            <p>{t('category.digitalAssetsDesc')}</p>
          </div>
        </div>
        <div className="category-progress-card">
          <div className="progress-stats">
            <div className="stat">
              <span className="stat-value">{progress.completed}</span>
              <span className="stat-label">{t('category.completed')}</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-value">{progress.total - progress.completed}</span>
              <span className="stat-label">{t('category.remaining')}</span>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress.percentage}%` }}></div>
          </div>
          <span className="progress-text">{progress.percentage}{t('category.complete')}</span>
        </div>
      </div>

      <div className="security-reminder">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M12 8v4M12 16h.01"/>
        </svg>
        <div>
          <strong>{t('digitalAssets.securityNotice')}</strong>
          <span>{t('digitalAssets.securityNoticeDesc')}</span>
        </div>
      </div>

      <div className="category-controls">
        <div className="search-filter-group">
          <div className="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder={t('category.searchDocuments')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {t('category.all')} ({Object.keys(digitalDocs).length})
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              {t('category.completed')} ({progress.completed})
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              {t('category.pending')} ({progress.total - progress.completed})
            </button>
          </div>
        </div>
      </div>

      {Object.entries(documentGroups).map(([groupKey, docKeys]) => {
        const groupDocs = docKeys
          .filter(key => filteredDocs.some(([k]) => k === key))
          .map(key => [key, digitalDocs[key]]);
        
        if (groupDocs.length === 0) return null;

        return (
          <div key={groupKey} className="document-group">
            <h2 className="group-title">{t(groupKey)}</h2>
            <div className="documents-grid">
              {groupDocs.map(([key, doc]) => (
                <DocumentCard
                  key={key}
                  docKey={key}
                  document={doc}
                  category="digitalAssets"
                  basePath="/digital-assets"
                />
              ))}
            </div>
          </div>
        );
      })}

      {filteredDocs.length === 0 && (
        <div className="no-results">
          <span className="no-results-icon">🔍</span>
          <h3>{t('category.noResults')}</h3>
          <p>{t('category.noResultsDesc')}</p>
        </div>
      )}

      <div className="help-card digital-help">
        <div className="help-icon">🔐</div>
        <div className="help-content">
          <h4>{t('digitalAssets.whyMatter')}</h4>
          <p>{t('digitalAssets.whyMatterDesc')}</p>
        </div>
      </div>
    </div>
  );
};

export default DigitalAssets;
