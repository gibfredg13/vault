import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './DigitalAssets.css';

const DigitalAssets = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedAssetType, setSelectedAssetType] = useState(null);

  const categories = [
    { id: 'all', label: t('digitalAssets.all'), icon: '📁' },
    { id: 'crypto', label: t('digitalAssets.crypto'), icon: '₿' },
    { id: 'nft', label: t('digitalAssets.nft'), icon: '🖼️' },
    { id: 'gaming', label: t('digitalAssets.gaming'), icon: '🎮' },
    { id: 'social', label: t('digitalAssets.socialMedia'), icon: '📱' },
    { id: 'subscription', label: t('digitalAssets.subscriptions'), icon: '📺' },
    { id: 'domain', label: t('digitalAssets.domains'), icon: '🌐' },
  ];

  const digitalAssets = [
    // Crypto
    {
      id: 1,
      category: 'crypto',
      name: 'Bitcoin Wallet',
      platform: 'Ledger Nano X',
      value: '€ 12,500',
      icon: '₿',
      details: {
        address: '1BvBMSE...k4Mf9K',
        seedPhrase: t('digitalAssets.storedEncrypted'),
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-15',
    },
    {
      id: 2,
      category: 'crypto',
      name: 'Ethereum Holdings',
      platform: 'Coinbase',
      value: '€ 8,200',
      icon: 'Ξ',
      details: {
        email: 'j.doe@email.com',
        twoFactor: true,
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-20',
    },
    // NFTs
    {
      id: 3,
      category: 'nft',
      name: 'CryptoPunk #4521',
      platform: 'OpenSea',
      value: '€ 45,000',
      icon: '🖼️',
      details: {
        collection: 'CryptoPunks',
        tokenId: '#4521',
        blockchain: 'Ethereum',
      },
      beneficiary: 'Thomas van Dijk',
      lastUpdated: '2026-01-10',
    },
    {
      id: 4,
      category: 'nft',
      name: 'Art Collection',
      platform: 'Foundation',
      value: '€ 3,200',
      icon: '🎨',
      details: {
        items: 5,
        collection: 'Various Artists',
      },
      beneficiary: 'Thomas van Dijk',
      lastUpdated: '2026-01-18',
    },
    // Gaming
    {
      id: 5,
      category: 'gaming',
      name: 'Steam Account',
      platform: 'Steam',
      value: '€ 2,500+',
      icon: '🎮',
      details: {
        username: 'ProGamer2024',
        games: 127,
        level: 45,
      },
      beneficiary: 'Thomas van Dijk',
      lastUpdated: '2026-01-22',
    },
    {
      id: 6,
      category: 'gaming',
      name: 'PlayStation Network',
      platform: 'PlayStation',
      value: t('digitalAssets.gamesValue'),
      icon: '🎯',
      details: {
        psnId: 'DutchGamer_NL',
        trophies: 1250,
      },
      beneficiary: 'Thomas van Dijk',
      lastUpdated: '2026-01-19',
    },
    // Social Media
    {
      id: 7,
      category: 'social',
      name: 'Instagram',
      platform: 'Meta',
      value: '15K followers',
      icon: '📸',
      details: {
        handle: '@johndoe_official',
        posts: 342,
        memorialOption: true,
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-24',
    },
    {
      id: 8,
      category: 'social',
      name: 'LinkedIn',
      platform: 'Microsoft',
      value: '2,500+ connections',
      icon: '💼',
      details: {
        profile: 'linkedin.com/in/johndoe',
        memorialOption: true,
      },
      beneficiary: t('digitalAssets.deactivate'),
      lastUpdated: '2026-01-20',
    },
    // Subscriptions
    {
      id: 9,
      category: 'subscription',
      name: 'Netflix Family',
      platform: 'Netflix',
      value: '€ 17,99/mo',
      icon: '📺',
      details: {
        plan: 'Premium (4K)',
        profiles: 4,
        billingDate: 15,
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-15',
    },
    {
      id: 10,
      category: 'subscription',
      name: 'Spotify Family',
      platform: 'Spotify',
      value: '€ 16,99/mo',
      icon: '🎵',
      details: {
        plan: 'Family (6 accounts)',
        playlists: 45,
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-15',
    },
    {
      id: 11,
      category: 'subscription',
      name: 'Adobe Creative Cloud',
      platform: 'Adobe',
      value: '€ 59,99/mo',
      icon: '🎨',
      details: {
        plan: 'All Apps',
        cloudStorage: '100 GB',
      },
      beneficiary: t('digitalAssets.cancel'),
      lastUpdated: '2026-01-10',
    },
    // Domains
    {
      id: 12,
      category: 'domain',
      name: 'johndoe.nl',
      platform: 'TransIP',
      value: '€ 50/yr',
      icon: '🌐',
      details: {
        expiresAt: '2027-06-15',
        autoRenew: true,
      },
      beneficiary: 'Emma van Dijk',
      lastUpdated: '2026-01-01',
    },
  ];

  const filteredAssets = activeCategory === 'all' 
    ? digitalAssets 
    : digitalAssets.filter(a => a.category === activeCategory);

  const totalValue = '€ 72,300+';
  const monthlySubscriptions = '€ 94,97';

  const assetTypes = [
    { id: 'crypto', label: t('digitalAssets.cryptoWallet'), icon: '₿' },
    { id: 'nft', label: 'NFT Collection', icon: '🖼️' },
    { id: 'gaming', label: t('digitalAssets.gamingAccount'), icon: '🎮' },
    { id: 'social', label: 'Social Media Account', icon: '📱' },
    { id: 'subscription', label: t('digitalAssets.subscription'), icon: '📺' },
    { id: 'domain', label: t('digitalAssets.domain'), icon: '🌐' },
    { id: 'cloud', label: t('digitalAssets.cloudStorage'), icon: '☁️' },
    { id: 'email', label: 'Email Account', icon: '📧' },
  ];

  if (!isOpen) return null;

  return (
    <div className="digital-assets-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="digital-assets-modal">
        <div className="da-header">
          <div className="da-header-content">
            <span className="da-icon">💎</span>
            <div>
              <h2>{t('digitalAssets.title')}</h2>
              <p>{t('digitalAssets.subtitle')}</p>
            </div>
          </div>
          <button className="close-da-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Summary Bar */}
        <div className="da-summary">
          <div className="summary-stat">
            <span className="stat-icon">💰</span>
            <div>
              <span className="stat-value">{totalValue}</span>
              <span className="stat-label">{t('digitalAssets.estValue')}</span>
            </div>
          </div>
          <div className="summary-stat">
            <span className="stat-icon">📅</span>
            <div>
              <span className="stat-value">{monthlySubscriptions}</span>
              <span className="stat-label">{t('digitalAssets.monthlySubscriptions')}</span>
            </div>
          </div>
          <div className="summary-stat">
            <span className="stat-icon">📊</span>
            <div>
              <span className="stat-value">{digitalAssets.length}</span>
              <span className="stat-label">{t('digitalAssets.digitalAssetsCount')}</span>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="da-categories">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-label">{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="da-content">
          <div className="assets-header">
            <h3>
              {activeCategory === 'all' 
                ? t('digitalAssets.allAssets')
                : categories.find(c => c.id === activeCategory)?.label}
              <span className="asset-count">({filteredAssets.length})</span>
            </h3>
            <button className="add-asset-btn" onClick={() => setShowAddModal(true)}>
              + {t('digitalAssets.addNew')}
            </button>
          </div>

          <div className="assets-list">
            {filteredAssets.map(asset => (
              <div key={asset.id} className="asset-card">
                <div className="asset-icon-wrapper">
                  <span className="asset-icon">{asset.icon}</span>
                </div>
                <div className="asset-info">
                  <h4>{asset.name}</h4>
                  <span className="asset-platform">{asset.platform}</span>
                  <div className="asset-details">
                    {asset.category === 'crypto' && asset.details.address && (
                      <span className="detail-chip">📍 {asset.details.address}</span>
                    )}
                    {asset.category === 'gaming' && asset.details.games && (
                      <span className="detail-chip">🎲 {asset.details.games} games</span>
                    )}
                    {asset.category === 'social' && asset.details.handle && (
                      <span className="detail-chip">{asset.details.handle}</span>
                    )}
                    {asset.category === 'subscription' && asset.details.plan && (
                      <span className="detail-chip">{asset.details.plan}</span>
                    )}
                    {asset.category === 'nft' && asset.details.collection && (
                      <span className="detail-chip">🏷️ {asset.details.collection}</span>
                    )}
                    {asset.category === 'domain' && asset.details.expiresAt && (
                      <span className="detail-chip">📅 {t('digitalAssets.expires')}: {asset.details.expiresAt}</span>
                    )}
                  </div>
                </div>
                <div className="asset-value">
                  <span className="value">{asset.value}</span>
                </div>
                <div className="asset-beneficiary">
                  <span className="beneficiary-label">{t('digitalAssets.beneficiary')}</span>
                  <span className="beneficiary-name">{asset.beneficiary}</span>
                </div>
                <div className="asset-actions">
                  <button className="edit-asset-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Tips Section */}
          <div className="da-tips">
            <h4>💡 {t('digitalAssets.tips')}</h4>
            <ul>
              <li>{t('digitalAssets.tip1')}</li>
              <li>{t('digitalAssets.tip2')}</li>
              <li>{t('digitalAssets.tip3')}</li>
              <li>{t('digitalAssets.tip4')}</li>
            </ul>
          </div>
        </div>

        {/* Add Asset Modal */}
        {showAddModal && (
          <div className="add-modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="add-modal" onClick={e => e.stopPropagation()}>
              <h3>{t('digitalAssets.addNewAsset')}</h3>
              
              <div className="asset-type-grid">
                {assetTypes.map(type => (
                  <button
                    key={type.id}
                    className={`asset-type-btn ${selectedAssetType === type.id ? 'selected' : ''}`}
                    onClick={() => setSelectedAssetType(type.id)}
                  >
                    <span className="type-icon">{type.icon}</span>
                    <span className="type-label">{type.label}</span>
                  </button>
                ))}
              </div>

              {selectedAssetType && (
                <form className="add-asset-form">
                  <div className="form-group">
                    <label>{t('digitalAssets.name')}</label>
                    <input type="text" placeholder={t('digitalAssets.namePlaceholder')} />
                  </div>
                  <div className="form-group">
                    <label>{t('digitalAssets.platform')}</label>
                    <input type="text" placeholder={t('digitalAssets.platformPlaceholder')} />
                  </div>
                  <div className="form-group">
                    <label>{t('digitalAssets.estimatedValue')}</label>
                    <input type="text" placeholder="€ 0" />
                  </div>
                  <div className="form-group">
                    <label>{t('digitalAssets.beneficiary')}</label>
                    <select>
                      <option>Emma van Dijk</option>
                      <option>Thomas van Dijk</option>
                      <option>{t('digitalAssets.cancelAfterDeath')}</option>
                      <option>{t('digitalAssets.deactivate')}</option>
                    </select>
                  </div>
                </form>
              )}

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowAddModal(false)}>
                  {t('common.cancel')}
                </button>
                <button className="save-btn" disabled={!selectedAssetType}>
                  {t('digitalAssets.addAsset')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalAssets;
