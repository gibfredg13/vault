import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useVault } from '../context/VaultContext';
import { useLanguage } from '../context/LanguageContext';
import { useAIConfig } from '../context/AIConfigContext';
import AIAssistant from '../components/shared/AIAssistant';
import FinancialTools from '../components/shared/FinancialTools';
import FamilyVault from '../components/shared/FamilyVault';
import SecurityCenter from '../components/shared/SecurityCenter';
import ProfessionalNetwork from '../components/shared/ProfessionalNetwork';
import INGIntegration from '../components/shared/INGIntegration';
import EmailIntegration from '../components/shared/EmailIntegration';
import PremiumFeatures from '../components/shared/PremiumFeatures';
import DigitalAssets from '../components/shared/DigitalAssets';
import EIDASWallet from '../components/shared/EIDASWallet';
import './Dashboard.css';

const Dashboard = () => {
  const { calculateProgress, getOverallProgress, documents } = useVault();
  const { t, language } = useLanguage();
  const { config } = useAIConfig();
  
  // Get dashboard settings with defaults
  const dashboardSettings = config.dashboardSettings || {};
  const sections = dashboardSettings.sections || {};
  const categorySettings = dashboardSettings.categories || {};
  const quickActionSettings = dashboardSettings.quickActions || {};
  const featureSettings = dashboardSettings.features || {};
  
  // Helper to check if section/item is visible
  const isSectionVisible = (key) => sections[key] !== false;
  const isCategoryVisible = (key) => categorySettings[key]?.visible !== false;
  const isQuickActionVisible = (key) => quickActionSettings[key]?.visible !== false;
  const isFeatureVisible = (key) => featureSettings[key]?.visible !== false;
  
  // Helper to get custom icon
  const getCategoryIcon = (key, defaultIcon) => categorySettings[key]?.customIcon || defaultIcon;
  const getQuickActionIcon = (key, defaultIcon) => quickActionSettings[key]?.customIcon || defaultIcon;
  const getFeatureIcon = (key, defaultIcon) => featureSettings[key]?.customIcon || defaultIcon;
  
  // Feature modal states
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showFinancialTools, setShowFinancialTools] = useState(false);
  const [showFamilyVault, setShowFamilyVault] = useState(false);
  const [showSecurityCenter, setShowSecurityCenter] = useState(false);
  const [showProfessionalNetwork, setShowProfessionalNetwork] = useState(false);
  const [showINGIntegration, setShowINGIntegration] = useState(false);
  const [showEmailIntegration, setShowEmailIntegration] = useState(false);
  const [showPremiumFeatures, setShowPremiumFeatures] = useState(false);
  const [showDigitalAssets, setShowDigitalAssets] = useState(false);
  const [showEIDASWallet, setShowEIDASWallet] = useState(false);
  
  const overallProgress = getOverallProgress();
  const legalProgress = calculateProgress('legalDocuments');
  const financialProgress = calculateProgress('financialDocuments');
  const digitalProgress = calculateProgress('digitalAssets');

  const categories = [
    {
      id: 'legal',
      number: 'I',
      titleKey: 'category.legalDocuments',
      descriptionKey: 'category.legalDocumentsDesc',
      icon: getCategoryIcon('legal', '📋'),
      path: '/legal-documents',
      progress: legalProgress,
      color: '#4F46E5',
      itemKeys: [
        'doc.will',
        'doc.powerOfAttorney',
        'doc.healthcarePOA',
        'doc.birthCertificate',
      ],
    },
    {
      id: 'financial',
      number: 'II',
      titleKey: 'category.financialDocuments',
      descriptionKey: 'category.financialDocumentsDesc',
      icon: getCategoryIcon('financial', '💰'),
      path: '/financial-documents',
      progress: financialProgress,
      color: '#059669',
      itemKeys: [
        'doc.lifeInsurance',
        'doc.investmentAccounts',
        'doc.propertyDeeds',
        'doc.loanDocuments',
      ],
    },
    {
      id: 'digital',
      number: 'III',
      titleKey: 'category.digitalAssets',
      descriptionKey: 'category.digitalAssetsDesc',
      icon: getCategoryIcon('digital', '💻'),
      path: '/digital-assets',
      progress: digitalProgress,
      color: '#DC2626',
      itemKeys: [
        'doc.onlineAccounts',
        'doc.passwords',
        'doc.digitalMedia',
        'doc.socialMedia',
      ],
    },
  ].filter(cat => isCategoryVisible(cat.id));

  const recentlyUpdated = [];
  Object.entries(documents).forEach(([category, docs]) => {
    Object.entries(docs).forEach(([key, doc]) => {
      if (doc.lastUpdated) {
        recentlyUpdated.push({
          category,
          key,
          ...doc,
        });
      }
    });
  });
  recentlyUpdated.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));

  return (
    <div className="dashboard">
      {/* Welcome Header */}
      {isSectionVisible('welcomeHeader') && (
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>{t('dashboard.welcome')}</h1>
          <p>{t('dashboard.welcomeDesc')}</p>
        </div>
        <div className="overall-progress-card">
          <div className="progress-circle-large">
            <svg viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#E5E5E5"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#FF6200"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${overallProgress.percentage * 2.83} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="progress-circle-content">
              <span className="progress-percentage">{overallProgress.percentage}%</span>
              <span className="progress-label">{t('dashboard.complete')}</span>
            </div>
          </div>
          <div className="progress-details">
            <h3>{t('dashboard.yourProgress')}</h3>
            <p>{overallProgress.completed} {t('common.of')} {overallProgress.total} {t('dashboard.itemsCompleted')}</p>
            <Link to="/succession" className="succession-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
              {t('dashboard.setupSuccession')}
            </Link>
          </div>
        </div>
      </div>
      )}

      {/* Security Banner */}
      {isSectionVisible('securityBanner') && (
      <div className="security-banner">
        <div className="security-banner-content">
          <div className="security-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <div className="security-text">
            <strong>{t('dashboard.dataProtected')}</strong>
            <span>{t('dashboard.securityFeatures')}</span>
          </div>
        </div>
      </div>
      )}

      {/* Category Cards */}
      {isSectionVisible('vaultCategories') && categories.length > 0 && (
      <div className="categories-section">
        <h2>{t('dashboard.vaultCategories')}</h2>
        <div className="category-cards">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={category.path} 
              className="category-card"
            >
              <div className="category-card-header">
                <div className="category-icon-wrapper" style={{ backgroundColor: `${category.color}15` }}>
                  <span className="category-icon">{category.icon}</span>
                </div>
                <span className="category-number" style={{ color: category.color }}>{category.number}</span>
              </div>
              
              <h3 className="category-title">{t(category.titleKey)}</h3>
              <p className="category-description">{t(category.descriptionKey)}</p>
              
              <div className="category-items">
                {category.itemKeys.map((itemKey, index) => (
                  <span key={index} className="category-item-tag">{t(itemKey)}</span>
                ))}
              </div>
              
              <div className="category-progress">
                <div className="progress-info">
                  <span>{t('dashboard.progress')}</span>
                  <span>{category.progress.completed}/{category.progress.total}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${category.progress.percentage}%`,
                      backgroundColor: category.color 
                    }}
                  />
                </div>
              </div>
              
              <div className="category-action">
                <span>{t('dashboard.viewManage')}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
      )}

      {/* Quick Actions */}
      {isSectionVisible('quickActions') && (
      <div className="quick-actions-section">
        <h2>{t('dashboard.quickActions')}</h2>
        <div className="quick-actions-grid">
          {isQuickActionVisible('createWill') && (
          <Link to="/legal-documents/will" className="quick-action-card">
            <span className="quick-action-icon">{getQuickActionIcon('createWill', '📝')}</span>
            <span className="quick-action-text">{t('dashboard.createWill')}</span>
          </Link>
          )}
          {isQuickActionVisible('addInsurance') && (
          <Link to="/financial-documents/lifeInsurance" className="quick-action-card">
            <span className="quick-action-icon">{getQuickActionIcon('addInsurance', '🛡️')}</span>
            <span className="quick-action-text">{t('dashboard.addInsurance')}</span>
          </Link>
          )}
          {isQuickActionVisible('storePasswords') && (
          <Link to="/digital-assets/passwords" className="quick-action-card">
            <span className="quick-action-icon">{getQuickActionIcon('storePasswords', '🔑')}</span>
            <span className="quick-action-text">{t('dashboard.storePasswords')}</span>
          </Link>
          )}
          {isQuickActionVisible('addBeneficiary') && (
          <Link to="/succession" className="quick-action-card">
            <span className="quick-action-icon">{getQuickActionIcon('addBeneficiary', '👥')}</span>
            <span className="quick-action-text">{t('dashboard.addBeneficiary')}</span>
          </Link>
          )}
        </div>
      </div>
      )}

      {/* Features Hub */}
      {isSectionVisible('featuresHub') && (
      <div className="features-hub-section">
        <h2>{t('features.title')}</h2>
        <div className="features-hub-grid">
          {isFeatureVisible('aiAssistant') && (
          <button className="feature-hub-card" onClick={() => setShowAIAssistant(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('aiAssistant', '🤖')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.aiAssistant')}</h4>
              <p>{t('features.aiAssistantDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('financialTools') && (
          <button className="feature-hub-card" onClick={() => setShowFinancialTools(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('financialTools', '📊')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.financialTools')}</h4>
              <p>{t('features.financialToolsDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('familyVault') && (
          <button className="feature-hub-card" onClick={() => setShowFamilyVault(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('familyVault', '👨‍👩‍👧‍👦')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.familyVault')}</h4>
              <p>{t('features.familyVaultDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('securityCenter') && (
          <button className="feature-hub-card" onClick={() => setShowSecurityCenter(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('securityCenter', '🔐')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.securityCenter')}</h4>
              <p>{t('features.securityCenterDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('professionalNetwork') && (
          <button className="feature-hub-card" onClick={() => setShowProfessionalNetwork(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('professionalNetwork', '👔')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.professionalNetwork')}</h4>
              <p>{t('features.professionalNetworkDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('ingIntegration') && (
          <button className="feature-hub-card ing" onClick={() => setShowINGIntegration(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('ingIntegration', '🏦')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.ingIntegration')}</h4>
              <p>{t('features.ingIntegrationDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('emailIntegration') && (
          <button className="feature-hub-card" onClick={() => setShowEmailIntegration(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('emailIntegration', '📧')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.emailIntegration')}</h4>
              <p>{t('features.emailIntegrationDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('digitalAssets') && (
          <button className="feature-hub-card" onClick={() => setShowDigitalAssets(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('digitalAssets', '💎')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.digitalAssets')}</h4>
              <p>{t('features.digitalAssetsDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('eidasWallet') && (
          <button className="feature-hub-card eidas" onClick={() => setShowEIDASWallet(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('eidasWallet', '🇪🇺')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.eidasWallet')}</h4>
              <p>{t('features.eidasWalletDesc')}</p>
            </div>
          </button>
          )}
          {isFeatureVisible('premium') && (
          <button className="feature-hub-card premium" onClick={() => setShowPremiumFeatures(true)}>
            <span className="feature-hub-icon">{getFeatureIcon('premium', '⭐')}</span>
            <div className="feature-hub-content">
              <h4>{t('features.premium')}</h4>
              <p>{t('features.premiumDesc')}</p>
            </div>
          </button>
          )}
        </div>
      </div>
      )}

      {/* Tips Section */}
      {isSectionVisible('tips') && (
      <div className="tips-section">
        <div className="tip-card">
          <div className="tip-icon">💡</div>
          <div className="tip-content">
            <h4>{t('dashboard.gettingStartedTip')}</h4>
            <p>{t('dashboard.gettingStartedDesc')}</p>
          </div>
        </div>
        <div className="tip-card">
          <div className="tip-icon">🔄</div>
          <div className="tip-content">
            <h4>{t('dashboard.keepUpdated')}</h4>
            <p>{t('dashboard.keepUpdatedDesc')}</p>
          </div>
        </div>
      </div>
      )}

      {/* Recent Activity */}
      {isSectionVisible('recentActivity') && recentlyUpdated.length > 0 && (
        <div className="recent-activity-section">
          <h2>{t('dashboard.recentActivity')}</h2>
          <div className="activity-list">
            {recentlyUpdated.slice(0, 5).map((item) => (
              <div key={`${item.category}-${item.key}`} className="activity-item">
                <div className="activity-icon">✓</div>
                <div className="activity-content">
                  <span className="activity-title">{item.title}</span>
                  <span className="activity-time">
                    {t('common.updated')} {new Date(item.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feature Modals */}
      <AIAssistant isOpen={showAIAssistant} onClose={() => setShowAIAssistant(false)} />
      <FinancialTools isOpen={showFinancialTools} onClose={() => setShowFinancialTools(false)} />
      <FamilyVault isOpen={showFamilyVault} onClose={() => setShowFamilyVault(false)} />
      <SecurityCenter isOpen={showSecurityCenter} onClose={() => setShowSecurityCenter(false)} />
      <ProfessionalNetwork isOpen={showProfessionalNetwork} onClose={() => setShowProfessionalNetwork(false)} />
      <INGIntegration isOpen={showINGIntegration} onClose={() => setShowINGIntegration(false)} />
      <EmailIntegration isOpen={showEmailIntegration} onClose={() => setShowEmailIntegration(false)} />
      <PremiumFeatures isOpen={showPremiumFeatures} onClose={() => setShowPremiumFeatures(false)} />
      <DigitalAssets isOpen={showDigitalAssets} onClose={() => setShowDigitalAssets(false)} />
      <EIDASWallet isOpen={showEIDASWallet} onClose={() => setShowEIDASWallet(false)} />
    </div>
  );
};

export default Dashboard;
