import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './SecurityCenter.css';

const SecurityCenter = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Access log data
  const accessLog = [
    {
      id: 1,
      action: t('security.loggedIn'),
      device: 'MacBook Pro - Chrome',
      location: 'Utrecht, Netherlands',
      ip: '192.168.1.***',
      timestamp: '2026-01-24 10:32:15',
      status: 'success',
    },
    {
      id: 2,
      action: t('security.documentViewed'),
      device: 'MacBook Pro - Chrome',
      location: 'Utrecht, Netherlands',
      ip: '192.168.1.***',
      timestamp: '2026-01-24 10:35:42',
      status: 'success',
      detail: 'Will & Testament',
    },
    {
      id: 3,
      action: t('security.failedLogin'),
      device: 'iPhone 15 - Safari',
      location: 'Amsterdam, Netherlands',
      ip: '83.162.***',
      timestamp: '2026-01-23 18:45:03',
      status: 'failed',
    },
    {
      id: 4,
      action: t('security.documentShared'),
      device: 'MacBook Pro - Chrome',
      location: 'Utrecht, Netherlands',
      ip: '192.168.1.***',
      timestamp: '2026-01-23 14:22:11',
      status: 'success',
      detail: 'Life Insurance → mr.jansen@notaris.nl',
    },
    {
      id: 5,
      action: t('security.passwordChanged'),
      device: 'MacBook Pro - Chrome',
      location: 'Utrecht, Netherlands',
      ip: '192.168.1.***',
      timestamp: '2026-01-20 09:15:33',
      status: 'success',
    },
  ];

  // Security settings
  const [securitySettings, setSecuritySettings] = useState({
    biometric: true,
    twoFactor: true,
    geofencing: false,
    loginAlerts: true,
    shareAlerts: true,
    sessionTimeout: '30',
  });

  // Trusted devices
  const trustedDevices = [
    {
      id: 1,
      name: 'MacBook Pro',
      browser: 'Chrome',
      lastActive: '2026-01-24 10:32',
      current: true,
    },
    {
      id: 2,
      name: 'iPhone 15',
      browser: 'Safari',
      lastActive: '2026-01-22 19:45',
      current: false,
    },
    {
      id: 3,
      name: 'iPad Air',
      browser: 'Safari',
      lastActive: '2026-01-15 14:20',
      current: false,
    },
  ];

  // Geofencing locations
  const trustedLocations = [
    { id: 1, name: t('security.home'), address: 'Utrecht, Netherlands' },
    { id: 2, name: t('security.work'), address: 'Amsterdam, Netherlands' },
  ];

  const handleSettingChange = (key, value) => {
    setSecuritySettings(prev => ({ ...prev, [key]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="security-center-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="security-center-modal">
        <div className="security-header">
          <div className="security-header-content">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <div>
              <h2>{t('security.title')}</h2>
              <p>{t('security.subtitle')}</p>
            </div>
          </div>
          <button className="close-security-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="security-tabs">
          <button 
            className={`sec-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            🔐 {t('security.overview')}
          </button>
          <button 
            className={`sec-tab ${activeTab === 'log' ? 'active' : ''}`}
            onClick={() => setActiveTab('log')}
          >
            📋 {t('security.activityLog')}
          </button>
          <button 
            className={`sec-tab ${activeTab === 'devices' ? 'active' : ''}`}
            onClick={() => setActiveTab('devices')}
          >
            📱 {t('security.devices')}
          </button>
          <button 
            className={`sec-tab ${activeTab === 'danger' ? 'active' : ''}`}
            onClick={() => setActiveTab('danger')}
          >
            ⚠️ {t('security.advanced')}
          </button>
        </div>

        <div className="security-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              {/* Security Score */}
              <div className="security-score-card">
                <div className="score-header">
                  <h3>{t('security.securityScore')}</h3>
                  <span className="score-badge excellent">
                    {t('security.excellent')}
                  </span>
                </div>
                <div className="score-visual">
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: '85%' }}></div>
                  </div>
                  <span className="score-value">85/100</span>
                </div>
                <p className="score-tip">
                  {language === 'nl' 
                    ? 'Tip: Schakel geofencing in voor extra beveiliging'
                    : 'Tip: Enable geofencing for extra security'}
                </p>
              </div>

              {/* Quick Settings */}
              <div className="quick-settings">
                <h3>{t('security.securitySettings')}</h3>
                
                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-icon">🔒</span>
                    <div>
                      <h4>{t('security.biometricAccess')}</h4>
                      <p>{t('security.biometricDesc')}</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={securitySettings.biometric}
                      onChange={(e) => handleSettingChange('biometric', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-icon">📱</span>
                    <div>
                      <h4>{t('security.twoFactor')}</h4>
                      <p>{t('security.twoFactorDesc')}</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={securitySettings.twoFactor}
                      onChange={(e) => handleSettingChange('twoFactor', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-icon">📍</span>
                    <div>
                      <h4>{t('security.geofencing')}</h4>
                      <p>{t('security.geofencingDesc')}</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={securitySettings.geofencing}
                      onChange={(e) => handleSettingChange('geofencing', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-icon">🔔</span>
                    <div>
                      <h4>{t('security.loginAlerts')}</h4>
                      <p>{t('security.loginAlertsDesc')}</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={securitySettings.loginAlerts}
                      onChange={(e) => handleSettingChange('loginAlerts', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <span className="setting-icon">⏱️</span>
                    <div>
                      <h4>{t('security.sessionTimeout')}</h4>
                      <p>{t('security.sessionTimeoutDesc')}</p>
                    </div>
                  </div>
                  <select 
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
                    className="timeout-select"
                  >
                    <option value="15">15 {t('security.minutes')}</option>
                    <option value="30">30 {t('security.minutes')}</option>
                    <option value="60">1 {t('security.hour')}</option>
                  </select>
                </div>
              </div>

              {/* Encryption Info */}
              <div className="encryption-card">
                <div className="encryption-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                  <span>{t('security.zeroKnowledge')}</span>
                </div>
                <p>
                  {language === 'nl' 
                    ? 'Uw gegevens zijn versleuteld met AES-256. Zelfs ING kan uw vault-inhoud niet bekijken.'
                    : 'Your data is encrypted with AES-256. Even ING cannot view your vault contents.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'log' && (
            <div className="log-section">
              <div className="log-header">
                <h3>{t('security.recentActivity')}</h3>
                <button className="export-log-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="7,10 12,15 17,10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  {t('security.export')}
                </button>
              </div>

              <div className="access-log">
                {accessLog.map(entry => (
                  <div key={entry.id} className={`log-entry status-${entry.status}`}>
                    <div className="log-icon">
                      {entry.status === 'success' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                          <polyline points="22,4 12,14.01 9,11.01"/>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="15" y1="9" x2="9" y2="15"/>
                          <line x1="9" y1="9" x2="15" y2="15"/>
                        </svg>
                      )}
                    </div>
                    <div className="log-content">
                      <div className="log-action">{entry.action}</div>
                      {entry.detail && <div className="log-detail">{entry.detail}</div>}
                      <div className="log-meta">
                        <span>{entry.device}</span>
                        <span>•</span>
                        <span>{entry.location}</span>
                        <span>•</span>
                        <span className="log-ip">{entry.ip}</span>
                      </div>
                    </div>
                    <div className="log-time">{entry.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'devices' && (
            <div className="devices-section">
              <h3>{t('security.trustedDevices')}</h3>
              
              <div className="devices-list">
                {trustedDevices.map(device => (
                  <div key={device.id} className={`device-card ${device.current ? 'current' : ''}`}>
                    <div className="device-icon">
                      {device.name.includes('Mac') ? '💻' : 
                       device.name.includes('iPhone') ? '📱' : '📱'}
                    </div>
                    <div className="device-info">
                      <h4>
                        {device.name}
                        {device.current && (
                          <span className="current-badge">
                            {t('security.current')}
                          </span>
                        )}
                      </h4>
                      <p>{device.browser}</p>
                      <span className="device-last-active">
                        {t('security.lastActive')}: {device.lastActive}
                      </span>
                    </div>
                    {!device.current && (
                      <button className="remove-device-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3,6 5,6 21,6"/>
                          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {securitySettings.geofencing && (
                <>
                  <h3>{t('security.trustedLocations')}</h3>
                  <div className="locations-list">
                    {trustedLocations.map(loc => (
                      <div key={loc.id} className="location-card">
                        <div className="location-icon">📍</div>
                        <div className="location-info">
                          <h4>{loc.name}</h4>
                          <p>{loc.address}</p>
                        </div>
                        <button className="remove-location-btn">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                    <button className="add-location-btn">
                      + {t('security.addLocation')}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="danger-section">
              <div className="danger-warning">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p>
                  {language === 'nl' 
                    ? 'Deze acties zijn permanent en kunnen niet ongedaan worden gemaakt.'
                    : 'These actions are permanent and cannot be undone.'}
                </p>
              </div>

              <div className="danger-actions">
                <div className="danger-action-card">
                  <div className="action-info">
                    <h4>{t('security.endAllSessions')}</h4>
                    <p>{language === 'nl' 
                      ? 'Log uit op alle apparaten behalve dit apparaat'
                      : 'Sign out from all devices except this one'}</p>
                  </div>
                  <button className="danger-btn secondary">
                    {t('security.signOutAll')}
                  </button>
                </div>

                <div className="danger-action-card">
                  <div className="action-info">
                    <h4>{t('security.exportData')}</h4>
                    <p>{language === 'nl' 
                      ? 'Download al uw vault-gegevens'
                      : 'Download all your vault data'}</p>
                  </div>
                  <button className="danger-btn secondary">
                    {t('security.export')}
                  </button>
                </div>

                <div className="danger-action-card critical">
                  <div className="action-info">
                    <h4>{t('security.deleteVault')}</h4>
                    <p>{language === 'nl' 
                      ? 'Verwijder alle gegevens permanent. Dit kan niet ongedaan worden gemaakt.'
                      : 'Delete all data permanently. This cannot be undone.'}</p>
                  </div>
                  <button 
                    className="danger-btn destructive"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3,6 5,6 21,6"/>
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                    {t('security.deleteVault')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="delete-confirm-overlay" onClick={() => setShowDeleteConfirm(false)}>
            <div className="delete-confirm-modal" onClick={e => e.stopPropagation()}>
              <div className="delete-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <h3>{t('security.areYouSure')}</h3>
              <p>
                {language === 'nl' 
                  ? 'Dit zal al uw documenten, instellingen en gegevens permanent verwijderen. Deze actie kan niet ongedaan worden gemaakt.'
                  : 'This will permanently delete all your documents, settings, and data. This action cannot be undone.'}
              </p>
              <div className="confirm-input">
                <label>
                  {t('security.typeToConfirm')}
                </label>
                <input type="text" placeholder={language === 'nl' ? 'VERWIJDEREN' : 'DELETE'} />
              </div>
              <div className="confirm-actions">
                <button className="cancel-btn" onClick={() => setShowDeleteConfirm(false)}>
                  {t('common.cancel')}
                </button>
                <button className="delete-confirm-btn" disabled>
                  {t('security.permanentlyDelete')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityCenter;
