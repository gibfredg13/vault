import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import LegacyContent from '../components/shared/LegacyContent';
import './Legacy.css';

const Legacy = () => {
  const { t } = useLanguage();

  return (
    <div className="legacy-page">
      <div className="legacy-header">
        <div className="legacy-header-content">
          <div className="legacy-icon">💝</div>
          <div className="legacy-title-section">
            <h1 className="legacy-title">{t('legacy.title')}</h1>
            <p className="legacy-subtitle">{t('legacy.description')}</p>
          </div>
        </div>
        
        <div className="legacy-stats">
          <div className="legacy-stat">
            <span className="stat-value">4</span>
            <span className="stat-label">{t('legacy.videoMessages')}</span>
          </div>
          <div className="legacy-stat">
            <span className="stat-value">3</span>
            <span className="stat-label">{t('legacy.letters')}</span>
          </div>
          <div className="legacy-stat">
            <span className="stat-value">2</span>
            <span className="stat-label">{t('legacy.photoAlbums')}</span>
          </div>
          <div className="legacy-stat">
            <span className="stat-value">8</span>
            <span className="stat-label">{t('legacy.timeline')}</span>
          </div>
        </div>
      </div>

      <LegacyContent />
    </div>
  );
};

export default Legacy;
