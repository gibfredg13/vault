import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useVault } from '../../context/VaultContext';
import { useLanguage } from '../../context/LanguageContext';
import NotificationsCenter from '../shared/NotificationsCenter';
import AIGuide from '../shared/AIGuide';
import './Layout.css';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, searchDocuments, notifications, removeNotification, getOverallProgress } = useVault();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const overallProgress = getOverallProgress();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navItems = [
    { path: '/dashboard', labelKey: 'nav.dashboard', icon: '🏠' },
    { path: '/legal-documents', labelKey: 'nav.legalDocuments', icon: '📋' },
    { path: '/financial-documents', labelKey: 'nav.financialDocuments', icon: '💰' },
    { path: '/digital-assets', labelKey: 'nav.digitalAssets', icon: '💻' },
    { path: '/legacy', labelKey: 'nav.legacy', icon: '💝' },
    { path: '/succession', labelKey: 'nav.succession', icon: '👥' },
  ];

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <Link to="/dashboard" className="logo">
              <div className="logo-icon">
                <img src="/logo.png" alt="ING Vault Logo" width="96" height="96" style={{ borderRadius: '8px' }} />
              </div>
              <span className="logo-text">ING <span className="logo-vault">Vault</span></span>
            </Link>
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>

          <div className="header-center">
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-wrapper">
                <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder={t('header.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
            </form>
          </div>

          <div className="header-right">
            {/* Notifications Bell */}
            <button 
              className="notifications-bell"
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label={t('notifications.title')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="notification-badge">3</span>
            </button>

            {/* Language Toggle */}
            <div className="language-toggle">
              <button
                className={`lang-btn ${language === 'nl' ? 'active' : ''}`}
                onClick={() => setLanguage('nl')}
                aria-label="Nederlands"
              >
                <span className="flag-icon">🇳🇱</span>
                <span className="lang-text">NL</span>
              </button>
              <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
                aria-label="English"
              >
                <span className="flag-icon">🇬🇧</span>
                <span className="lang-text">EN</span>
              </button>
            </div>

            <div className="security-indicator">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
              <span>{t('header.secured')}</span>
            </div>
            <div className="progress-indicator">
              <div className="progress-ring">
                <svg width="40" height="40">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    stroke="#E5E5E5"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    stroke="#FF6200"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={`${overallProgress.percentage} 100`}
                    strokeLinecap="round"
                    transform="rotate(-90 20 20)"
                  />
                </svg>
                <span className="progress-text">{overallProgress.percentage}%</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="nav-content">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{t(item.labelKey)}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>

      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map((notification) => (
          <div 
            key={notification.id} 
            className={`notification notification-${notification.type}`}
          >
            <div className="notification-content">
              {notification.type === 'success' && <span className="notification-icon">✓</span>}
              {notification.type === 'error' && <span className="notification-icon">✕</span>}
              {notification.type === 'info' && <span className="notification-icon">ℹ</span>}
              <span className="notification-message">{notification.message}</span>
            </div>
            <button 
              className="notification-close"
              onClick={() => removeNotification(notification.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <p>{t('footer.copyright')}</p>
          </div>
          <div className="footer-right">
            <span className="footer-security">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              {t('footer.encryption')}
            </span>
            <span className="footer-separator">|</span>
            <span>{t('footer.gdpr')}</span>
          </div>
        </div>
      </footer>

      {/* Notifications Center */}
      <NotificationsCenter 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
      />

      {/* AI Guide - Floating Assistant */}
      <AIGuide />
    </div>
  );
};

export default Layout;
