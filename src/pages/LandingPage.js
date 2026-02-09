import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './LandingPage.css';

const LandingPage = () => {
  const { t, language, setLanguage } = useLanguage();
  
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="landing-header-content">
          <Link to="/" className="landing-logo">
            <img src="/logo.png" alt="ING Vault Logo" width="120" height="120" style={{ borderRadius: '8px' }} />
            <span>ING <span className="text-orange">Vault</span></span>
          </Link>
          <nav className="landing-nav">
            <a href="#features">{t('landing.features')}</a>
            <a href="#security">{t('landing.security')}</a>
            <a href="#how-it-works">{t('landing.howItWorks')}</a>
            <button 
              className="language-toggle-landing"
              onClick={() => setLanguage(language === 'nl' ? 'en' : 'nl')}
              title={language === 'nl' ? 'Switch to English' : 'Schakel naar Nederlands'}
            >
              {language === 'nl' ? '🇳🇱 NL' : '🇬🇧 EN'}
            </button>
            <Link to="/dashboard" className="btn btn-primary">{t('landing.getStarted')}</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            {t('landing.newFromING')}
          </div>
          <h1 className="hero-title">
            {t('landing.heroTitle')}<br/>
            <span className="text-orange">{t('landing.heroSubtitle')}</span>
          </h1>
          <p className="hero-subtitle">
            {t('landing.heroDescription')}
          </p>
          <div className="hero-cta">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
              </svg>
              {t('landing.exploreVault')}
            </Link>
            <a href="#how-it-works" className="btn btn-secondary btn-lg">
              {t('landing.learnMore')}
            </a>
          </div>
          <div className="hero-trust-badges">
            <div className="trust-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>{t('landing.bankLevelSecurity')}</span>
            </div>
            <div className="trust-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <span>{t('landing.encryption')}</span>
            </div>
            <div className="trust-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              <span>{t('landing.access247')}</span>
            </div>
          </div>
        </div>
        <div className="hero-illustration">
          <div className="vault-visual">
            <div className="vault-door">
              <div className="vault-handle"></div>
              <div className="vault-lock">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
              </div>
            </div>
            <div className="floating-docs">
              <div className="float-doc doc-1">📋</div>
              <div className="float-doc doc-2">💰</div>
              <div className="float-doc doc-3">💻</div>
              <div className="float-doc doc-4">🔐</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="value-section" id="features">
        <div className="value-content">
          <h2 className="section-title">
            {t('landing.protectingData')}
          </h2>
          <p className="section-subtitle">
            {t('landing.protectingDataDesc')}
          </p>
          
          <div className="value-grid">
            <div className="value-card">
              <div className="value-icon">🚫</div>
              <h3>{t('landing.noAds')}</h3>
              <p>{t('landing.noAdsDesc')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤖</div>
              <h3>{t('landing.noAI')}</h3>
              <p>{t('landing.noAIDesc')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⛓️</div>
              <h3>{t('landing.noBlockchain')}</h3>
              <p>{t('landing.noBlockchainDesc')}</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🛡️</div>
              <h3>{t('landing.worldClass')}</h3>
              <p>{t('landing.worldClassDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="categories-section" id="how-it-works">
        <div className="categories-content">
          <h2 className="section-title">{t('landing.everythingInOne')}</h2>
          <p className="section-subtitle">
            {t('landing.organizeLife')}
          </p>
          
          <div className="categories-grid">
            <div className="category-preview">
              <div className="category-number">I</div>
              <div className="category-icon">📋</div>
              <h3>{t('category.legalDocuments')}</h3>
              <p>{t('landing.legalDesc')}</p>
              <ul className="category-list">
                <li>{t('doc.will')}</li>
                <li>{t('doc.powerOfAttorney')}</li>
                <li>{t('doc.advanceDirective')}</li>
                <li>{t('landing.certificates')}</li>
              </ul>
            </div>
            
            <div className="category-preview featured">
              <div className="category-number">II</div>
              <div className="category-icon">💰</div>
              <h3>{t('category.financialDocuments')}</h3>
              <p>{t('landing.financialDesc')}</p>
              <ul className="category-list">
                <li>{t('doc.lifeInsurance')}</li>
                <li>{t('doc.investmentAccounts')}</li>
                <li>{t('doc.propertyDeeds')}</li>
                <li>{t('doc.bankAccounts')}</li>
              </ul>
            </div>
            
            <div className="category-preview">
              <div className="category-number">III</div>
              <div className="category-icon">💻</div>
              <h3>{t('category.digitalAssets')}</h3>
              <p>{t('landing.digitalDesc')}</p>
              <ul className="category-list">
                <li>{t('landing.onlineRecovery')}</li>
                <li>{t('landing.passwordManagement')}</li>
                <li>{t('landing.digitalMedia')}</li>
                <li>{t('landing.socialMediaAccess')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="security-section" id="security">
        <div className="security-content">
          <div className="security-text">
            <h2 className="section-title">{t('landing.bankGradeSecurity')}</h2>
            <p>
              {t('landing.bankGradeSecurityDesc')}
            </p>
            <div className="security-features">
              <div className="security-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <h4>{t('landing.endToEndEncryption')}</h4>
                  <p>{t('landing.endToEndEncryptionDesc')}</p>
                </div>
              </div>
              <div className="security-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
                <div>
                  <h4>{t('landing.mfa')}</h4>
                  <p>{t('landing.mfaDesc')}</p>
                </div>
              </div>
              <div className="security-feature">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
                </svg>
                <div>
                  <h4>{t('landing.controlledAccess')}</h4>
                  <p>{t('landing.controlledAccessDesc')}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="security-visual">
            <div className="security-shield">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="1">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <div className="shield-checkmark">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>{t('landing.takeControl')}</h2>
          <p>{t('landing.startOrganizing')}</p>
          <Link to="/dashboard" className="btn btn-primary btn-lg">
            {t('landing.getStartedNow')}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-content">
          <div className="footer-brand">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="#FF6200"/>
              <path d="M8 16L16 8L24 16L16 24L8 16Z" fill="white"/>
              <circle cx="16" cy="16" r="4" fill="#FF6200"/>
            </svg>
            <span>ING Vault</span>
          </div>
          <div className="footer-links">
            <a href="#privacy">{t('landing.privacyPolicy')}</a>
            <a href="#terms">{t('landing.termsOfService')}</a>
            <a href="#security">{t('landing.security')}</a>
            <a href="#contact">{t('landing.contact')}</a>
          </div>
          <div className="footer-bottom">
            <p>{t('footer.copyright')}</p>
            <div className="footer-badges">
              <span>{t('footer.gdpr')}</span>
              <span>•</span>
              <span>ISO 27001</span>
              <span>•</span>
              <span>SOC 2 Type II</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
