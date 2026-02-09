import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './INGIntegration.css';

const INGIntegration = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('accounts');
  const [syncing, setSyncing] = useState({});

  // Mock ING account data
  const accounts = [
    {
      id: 1,
      type: 'checking',
      name: t('ing.checkingAccount'),
      number: 'NL91 INGB 0001 2345 67',
      balance: 12450.75,
      lastSync: '2026-01-24 10:30',
      autoSync: true,
    },
    {
      id: 2,
      type: 'savings',
      name: t('ing.orangeSavings'),
      number: 'NL91 INGB 0007 6543 21',
      balance: 85000.00,
      lastSync: '2026-01-24 10:30',
      autoSync: true,
    },
    {
      id: 3,
      type: 'joint',
      name: t('ing.jointAccount'),
      number: 'NL91 INGB 0009 8765 43',
      balance: 5230.50,
      lastSync: '2026-01-24 10:30',
      autoSync: false,
    },
  ];

  // Investment portfolio
  const investments = {
    totalValue: 156750.00,
    totalGain: 12450.00,
    gainPercentage: 8.6,
    lastSync: '2026-01-24 09:00',
    holdings: [
      { name: 'ING Global Index Fund', value: 75000, allocation: 48 },
      { name: 'ING Sustainable Equity', value: 45000, allocation: 29 },
      { name: 'ING Euro Bond Fund', value: 25000, allocation: 16 },
      { name: 'ING Cash Reserve', value: 11750, allocation: 7 },
    ],
  };

  // Insurance products
  const insurances = [
    {
      id: 1,
      type: 'life',
      name: t('ing.termLifeInsurance'),
      policyNumber: 'LV-2020-123456',
      coverage: 250000,
      premium: 35.50,
      premiumFreq: t('ing.perMonth'),
      status: 'active',
      endDate: '2040-06-15',
      synced: true,
    },
    {
      id: 2,
      type: 'home',
      name: t('ing.homeInsurance'),
      policyNumber: 'WV-2019-789012',
      coverage: 450000,
      premium: 62.00,
      premiumFreq: t('ing.perMonth'),
      status: 'active',
      endDate: 'ongoing',
      synced: true,
    },
    {
      id: 3,
      type: 'disability',
      name: t('ing.disabilityInsurance'),
      policyNumber: 'AO-2021-345678',
      coverage: 36000,
      premium: 89.00,
      premiumFreq: t('ing.perMonth'),
      status: 'active',
      endDate: '2051-01-01',
      synced: false,
    },
  ];

  // Mortgage data
  const mortgage = {
    bank: 'ING',
    type: t('ing.annuityMortgage'),
    originalAmount: 380000,
    remainingBalance: 285000,
    interestRate: 3.2,
    fixedUntil: '2028-06-01',
    monthlyPayment: 1650,
    property: 'Singel 123, 3511 Utrecht',
    synced: true,
    lastSync: '2026-01-24 08:00',
  };

  const handleSync = (itemId, type) => {
    setSyncing(prev => ({ ...prev, [`${type}-${itemId}`]: true }));
    setTimeout(() => {
      setSyncing(prev => ({ ...prev, [`${type}-${itemId}`]: false }));
    }, 2000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  if (!isOpen) return null;

  return (
    <div className="ing-integration-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ing-integration-modal">
        <div className="ing-header">
          <div className="ing-header-content">
            <div className="ing-logo-box">ING</div>
            <div>
              <h2>{t('ing.title')}</h2>
              <p>{t('ing.subtitle')}</p>
            </div>
          </div>
          <button className="close-ing-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="ing-tabs">
          <button 
            className={`ing-tab ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            💳 {t('ing.accounts')}
          </button>
          <button 
            className={`ing-tab ${activeTab === 'investments' ? 'active' : ''}`}
            onClick={() => setActiveTab('investments')}
          >
            📈 {t('ing.investments')}
          </button>
          <button 
            className={`ing-tab ${activeTab === 'insurance' ? 'active' : ''}`}
            onClick={() => setActiveTab('insurance')}
          >
            🛡️ {t('ing.insuranceTab')}
          </button>
          <button 
            className={`ing-tab ${activeTab === 'mortgage' ? 'active' : ''}`}
            onClick={() => setActiveTab('mortgage')}
          >
            🏠 {t('ing.mortgageTab')}
          </button>
        </div>

        <div className="ing-content">
          {activeTab === 'accounts' && (
            <div className="accounts-section">
              <div className="section-header">
                <h3>{t('ing.yourAccounts')}</h3>
                <button className="sync-all-btn" onClick={() => accounts.forEach(a => handleSync(a.id, 'account'))}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23,4 23,10 17,10"/>
                    <polyline points="1,20 1,14 7,14"/>
                    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                  </svg>
                  {t('ing.syncAll')}
                </button>
              </div>

              <div className="accounts-list">
                {accounts.map(acc => (
                  <div key={acc.id} className="account-card">
                    <div className="account-icon">
                      {acc.type === 'checking' ? '💳' : acc.type === 'savings' ? '🐷' : '👥'}
                    </div>
                    <div className="account-info">
                      <h4>{acc.name}</h4>
                      <p className="account-number">{acc.number}</p>
                      <span className="sync-time">
                        {t('ing.lastSync')}: {acc.lastSync}
                      </span>
                    </div>
                    <div className="account-balance">
                      <span className="balance-amount">{formatCurrency(acc.balance)}</span>
                      <div className="account-actions">
                        <label className="auto-sync-toggle">
                          <input type="checkbox" checked={acc.autoSync} readOnly />
                          <span className="toggle-label">
                            {t('ing.autoSync')}
                          </span>
                        </label>
                        <button 
                          className={`sync-btn ${syncing[`account-${acc.id}`] ? 'syncing' : ''}`}
                          onClick={() => handleSync(acc.id, 'account')}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="23,4 23,10 17,10"/>
                            <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="integration-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <p>
                  {language === 'nl' 
                    ? 'Rekeningsaldi worden automatisch bijgewerkt voor uw financiële overzicht.'
                    : 'Account balances are automatically updated for your financial overview.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'investments' && (
            <div className="investments-section">
              <div className="portfolio-summary">
                <div className="portfolio-value">
                  <span className="label">{t('ing.totalValue')}</span>
                  <span className="value">{formatCurrency(investments.totalValue)}</span>
                </div>
                <div className="portfolio-gain positive">
                  <span className="gain-amount">+{formatCurrency(investments.totalGain)}</span>
                  <span className="gain-percent">+{investments.gainPercentage}%</span>
                </div>
              </div>

              <div className="holdings-section">
                <h4>{t('ing.yourHoldings')}</h4>
                <div className="holdings-list">
                  {investments.holdings.map((h, i) => (
                    <div key={i} className="holding-item">
                      <div className="holding-info">
                        <span className="holding-name">{h.name}</span>
                        <span className="holding-allocation">{h.allocation}%</span>
                      </div>
                      <div className="holding-bar">
                        <div 
                          className="holding-fill" 
                          style={{ width: `${h.allocation}%`, backgroundColor: ['#FF6200', '#FF8533', '#FFB380', '#FFD9BF'][i] }}
                        ></div>
                      </div>
                      <span className="holding-value">{formatCurrency(h.value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sync-status">
                <span className="sync-indicator active"></span>
                <span>{t('ing.autoSynchronized')}</span>
                <span className="last-sync">{investments.lastSync}</span>
              </div>
            </div>
          )}

          {activeTab === 'insurance' && (
            <div className="insurance-section">
              <div className="insurance-list">
                {insurances.map(ins => (
                  <div key={ins.id} className={`insurance-card ${ins.synced ? 'synced' : 'not-synced'}`}>
                    <div className="insurance-icon">
                      {ins.type === 'life' ? '❤️' : ins.type === 'home' ? '🏠' : '🛡️'}
                    </div>
                    <div className="insurance-info">
                      <h4>{ins.name}</h4>
                      <p className="policy-number">{ins.policyNumber}</p>
                      <div className="insurance-details">
                        <span className="coverage">
                          {t('ing.coverage')}: {formatCurrency(ins.coverage)}
                        </span>
                        <span className="premium">
                          {formatCurrency(ins.premium)} {ins.premiumFreq}
                        </span>
                      </div>
                      <span className="end-date">
                        {ins.endDate === 'ongoing' 
                          ? t('ing.ongoing')
                          : `${t('ing.endDate')}: ${ins.endDate}`}
                      </span>
                    </div>
                    <div className="insurance-actions">
                      <span className={`sync-status-badge ${ins.synced ? 'synced' : ''}`}>
                        {ins.synced 
                          ? `✓ ${t('ing.linked')}`
                          : t('ing.notLinked')}
                      </span>
                      {!ins.synced && (
                        <button className="link-btn">
                          {t('ing.link')}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="insurance-tip">
                <span className="tip-icon">💡</span>
                <p>
                  {language === 'nl' 
                    ? 'Gekoppelde verzekeringen worden automatisch toegevoegd aan uw vermogensoverzicht en begunstigden planning.'
                    : 'Linked insurances are automatically added to your net worth overview and beneficiary planning.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'mortgage' && (
            <div className="mortgage-section">
              {mortgage.synced ? (
                <>
                  <div className="mortgage-card">
                    <div className="mortgage-header">
                      <span className="mortgage-type">{mortgage.type}</span>
                      <span className="mortgage-bank">{mortgage.bank}</span>
                    </div>
                    
                    <div className="mortgage-property">
                      <span className="property-icon">🏠</span>
                      <span>{mortgage.property}</span>
                    </div>

                    <div className="mortgage-progress">
                      <div className="progress-labels">
                        <span>{t('ing.paidOff')}</span>
                        <span>{t('ing.remaining')}</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${((mortgage.originalAmount - mortgage.remainingBalance) / mortgage.originalAmount) * 100}%` }}
                        ></div>
                      </div>
                      <div className="progress-amounts">
                        <span>{formatCurrency(mortgage.originalAmount - mortgage.remainingBalance)}</span>
                        <span>{formatCurrency(mortgage.remainingBalance)}</span>
                      </div>
                    </div>

                    <div className="mortgage-details-grid">
                      <div className="detail-item">
                        <span className="detail-label">{t('ing.interest')}</span>
                        <span className="detail-value">{mortgage.interestRate}%</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">{t('ing.fixedUntil')}</span>
                        <span className="detail-value">{mortgage.fixedUntil}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">{t('ing.monthlyPayment')}</span>
                        <span className="detail-value">{formatCurrency(mortgage.monthlyPayment)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">{t('ing.original')}</span>
                        <span className="detail-value">{formatCurrency(mortgage.originalAmount)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mortgage-documents">
                    <h4>{t('ing.relatedDocuments')}</h4>
                    <div className="doc-list">
                      <div className="doc-item imported">
                        <span className="doc-icon">📄</span>
                        <span className="doc-name">{t('ing.mortgageDeed')}</span>
                        <span className="doc-status">✓ {t('ing.inVault')}</span>
                      </div>
                      <div className="doc-item imported">
                        <span className="doc-icon">📄</span>
                        <span className="doc-name">{t('ing.appraisalReport')}</span>
                        <span className="doc-status">✓ {t('ing.inVault')}</span>
                      </div>
                      <div className="doc-item">
                        <span className="doc-icon">📄</span>
                        <span className="doc-name">{t('ing.interestStatement')}</span>
                        <button className="import-doc-btn">{t('ing.import')}</button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="no-mortgage">
                  <span className="no-mortgage-icon">🏠</span>
                  <h4>{t('ingIntegration.noMortgageLinked')}</h4>
                  <p>
                    {t('ingIntegration.linkMortgageDesc')}
                  </p>
                  <button className="link-mortgage-btn">
                    {t('ingIntegration.linkMortgage')}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default INGIntegration;
