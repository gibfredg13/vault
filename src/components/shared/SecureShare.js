import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './SecureShare.css';

const SecureShare = ({ isOpen, document, documentKey, category, onClose }) => {
  const { t } = useLanguage();
  const [shareType, setShareType] = useState('link'); // 'link', 'professional', 'family'
  const [shareSettings, setShareSettings] = useState({
    expiresIn: '24h',
    password: '',
    requiresPassword: false,
    accessCount: 1,
    allowDownload: true,
    notifyOnAccess: true,
  });
  const [generatedLink, setGeneratedLink] = useState(null);
  const [shareHistory, setShareHistory] = useState([
    {
      id: 1,
      recipient: 'mr.jansen@notaris.nl',
      type: 'professional',
      accessedAt: '2026-01-20 14:32',
      status: 'viewed',
      expiresAt: '2026-01-27',
    },
    {
      id: 2,
      recipient: 'Partner (Emma)',
      type: 'family',
      accessedAt: null,
      status: 'pending',
      expiresAt: '2026-02-24',
    },
  ]);

  const professionals = [
    { id: 1, name: 'Mr. H.J. Jansen', type: 'Notaris', org: 'Jansen & Partners Notarissen', verified: true },
    { id: 2, name: 'Drs. A. de Vries', type: 'Belastingadviseur', org: 'ING Financial Services', verified: true },
    { id: 3, name: 'Mr. K. Bakker', type: 'Advocaat Erfrecht', org: 'Bakker Advocaten', verified: true },
  ];

  const generateShareLink = () => {
    const randomId = Math.random().toString(36).substring(2, 15);
    const link = `https://vault.ing.nl/share/${randomId}`;
    setGeneratedLink({
      url: link,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + (shareSettings.expiresIn === '24h' ? 86400000 : 
        shareSettings.expiresIn === '7d' ? 604800000 : 2592000000)).toISOString(),
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink.url);
  };

  const revokeAccess = (shareId) => {
    setShareHistory(prev => prev.filter(s => s.id !== shareId));
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="secure-share-overlay" onClick={handleOverlayClick}>
      <div className="secure-share-modal">
        <div className="share-modal-header">
          <div className="share-header-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <circle cx="18" cy="5" r="3"/>
              <circle cx="6" cy="12" r="3"/>
              <circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
            <div>
              <h2>{t('share.title')}</h2>
              <p className="share-doc-name">{document?.title}</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="share-type-tabs">
          <button 
            className={`share-tab ${shareType === 'link' ? 'active' : ''}`}
            onClick={() => setShareType('link')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
              <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
            </svg>
            {t('share.temporaryLink')}
          </button>
          <button 
            className={`share-tab ${shareType === 'professional' ? 'active' : ''}`}
            onClick={() => setShareType('professional')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {t('share.withProfessional')}
          </button>
          <button 
            className={`share-tab ${shareType === 'family' ? 'active' : ''}`}
            onClick={() => setShareType('family')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87"/>
              <path d="M16 3.13a4 4 0 010 7.75"/>
            </svg>
            {t('share.withFamily')}
          </button>
        </div>

        <div className="share-content">
          {shareType === 'link' && (
            <div className="share-link-section">
              <div className="share-settings">
                <div className="setting-group">
                  <label>{t('share.expiresIn')}</label>
                  <div className="expiry-options">
                    {['24h', '7d', '30d'].map(option => (
                      <button
                        key={option}
                        className={`expiry-btn ${shareSettings.expiresIn === option ? 'active' : ''}`}
                        onClick={() => setShareSettings(prev => ({ ...prev, expiresIn: option }))}
                      >
                        {option === '24h' ? '24 uur' : option === '7d' ? '7 dagen' : '30 dagen'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-group">
                  <label className="toggle-label">
                    <input
                      type="checkbox"
                      checked={shareSettings.requiresPassword}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        requiresPassword: e.target.checked 
                      }))}
                    />
                    <span className="toggle-switch"></span>
                    {t('share.passwordProtection')}
                  </label>
                  {shareSettings.requiresPassword && (
                    <input
                      type="password"
                      className="share-password-input"
                      placeholder={t('share.enterPassword')}
                      value={shareSettings.password}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        password: e.target.value 
                      }))}
                    />
                  )}
                </div>

                <div className="setting-group">
                  <label>{t('share.maxAccess')}</label>
                  <select
                    value={shareSettings.accessCount}
                    onChange={(e) => setShareSettings(prev => ({ 
                      ...prev, 
                      accessCount: parseInt(e.target.value) 
                    }))}
                  >
                    <option value={1}>1 keer</option>
                    <option value={3}>3 keer</option>
                    <option value={5}>5 keer</option>
                    <option value={-1}>Onbeperkt</option>
                  </select>
                </div>

                <div className="setting-group checkboxes">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={shareSettings.allowDownload}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        allowDownload: e.target.checked 
                      }))}
                    />
                    {t('share.allowDownload')}
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={shareSettings.notifyOnAccess}
                      onChange={(e) => setShareSettings(prev => ({ 
                        ...prev, 
                        notifyOnAccess: e.target.checked 
                      }))}
                    />
                    {t('share.notifyOnAccess')}
                  </label>
                </div>
              </div>

              {!generatedLink ? (
                <button className="generate-link-btn" onClick={generateShareLink}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                  </svg>
                  {t('share.generateLink')}
                </button>
              ) : (
                <div className="generated-link-box">
                  <div className="link-display">
                    <input type="text" value={generatedLink.url} readOnly />
                    <button className="copy-btn" onClick={copyToClipboard}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                    </button>
                  </div>
                  <p className="link-expiry">
                    {t('share.expiresOn')}: {new Date(generatedLink.expiresAt).toLocaleDateString('nl-NL')}
                  </p>
                </div>
              )}
            </div>
          )}

          {shareType === 'professional' && (
            <div className="share-professional-section">
              <div className="professional-search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
                <input type="text" placeholder={t('share.searchProfessional')} />
              </div>

              <div className="professionals-list">
                {professionals.map(prof => (
                  <div key={prof.id} className="professional-card">
                    <div className="prof-avatar">
                      {prof.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="prof-info">
                      <h4>
                        {prof.name}
                        {prof.verified && (
                          <span className="verified-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="#22C55E" stroke="white" strokeWidth="2">
                              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                              <polyline points="22 4 12 14.01 9 11.01"/>
                            </svg>
                            ING Verified
                          </span>
                        )}
                      </h4>
                      <p>{prof.type} • {prof.org}</p>
                    </div>
                    <button className="share-to-prof-btn">
                      {t('share.sendSecurely')}
                    </button>
                  </div>
                ))}
              </div>

              <div className="add-professional">
                <button className="add-prof-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  {t('share.addNewProfessional')}
                </button>
              </div>
            </div>
          )}

          {shareType === 'family' && (
            <div className="share-family-section">
              <div className="family-members">
                <div className="family-member">
                  <div className="member-avatar primary">EP</div>
                  <div className="member-info">
                    <h4>Emma Pietersen</h4>
                    <p>Partner • {t('share.fullAccess')}</p>
                  </div>
                  <label className="share-toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-switch"></span>
                  </label>
                </div>
                <div className="family-member">
                  <div className="member-avatar">LP</div>
                  <div className="member-info">
                    <h4>Lucas Pietersen</h4>
                    <p>{t('share.child')} • 24 {t('share.years')}</p>
                  </div>
                  <label className="share-toggle">
                    <input type="checkbox" />
                    <span className="toggle-switch"></span>
                  </label>
                </div>
                <div className="family-member">
                  <div className="member-avatar">SP</div>
                  <div className="member-info">
                    <h4>Sophie Pietersen</h4>
                    <p>{t('share.child')} • 21 {t('share.years')}</p>
                  </div>
                  <label className="share-toggle">
                    <input type="checkbox" />
                    <span className="toggle-switch"></span>
                  </label>
                </div>
              </div>

              <button className="invite-family-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <line x1="20" y1="8" x2="20" y2="14"/>
                  <line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
                {t('share.inviteFamilyMember')}
              </button>
            </div>
          )}
        </div>

        {/* Share History */}
        <div className="share-history">
          <h3>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            {t('share.history')}
          </h3>
          {shareHistory.length > 0 ? (
            <div className="history-list">
              {shareHistory.map(share => (
                <div key={share.id} className="history-item">
                  <div className="history-icon">
                    {share.type === 'professional' ? '👔' : '👨‍👩‍👧'}
                  </div>
                  <div className="history-info">
                    <span className="history-recipient">{share.recipient}</span>
                    <span className="history-meta">
                      {share.status === 'viewed' 
                        ? `${t('share.viewedOn')} ${share.accessedAt}`
                        : t('share.notYetViewed')
                      }
                    </span>
                  </div>
                  <div className="history-status">
                    <span className={`status-badge ${share.status}`}>
                      {share.status === 'viewed' ? t('share.viewed') : t('share.pending')}
                    </span>
                  </div>
                  <button 
                    className="revoke-btn"
                    onClick={() => revokeAccess(share.id)}
                    title={t('share.revokeAccess')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="15" y1="9" x2="9" y2="15"/>
                      <line x1="9" y1="9" x2="15" y2="15"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-history">{t('share.noHistory')}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecureShare;
