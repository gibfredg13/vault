import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './VersionHistory.css';

const VersionHistory = ({ versions = [], currentData, onRestore }) => {
  const { t, language } = useLanguage();
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [showDiff, setShowDiff] = useState(false);
  const [compareVersions, setCompareVersions] = useState({ from: null, to: null });

  // Calculate diff between two versions
  const calculateDiff = (oldData, newData) => {
    const changes = {
      added: [],
      removed: [],
      modified: [],
    };

    if (!oldData || !newData) return changes;

    const oldFields = oldData ? Object.keys(oldData) : [];
    const newFields = newData ? Object.keys(newData) : [];

    // Find added fields
    newFields.forEach(field => {
      if (!oldFields.includes(field)) {
        changes.added.push({ field, value: newData[field] });
      }
    });

    // Find removed fields
    oldFields.forEach(field => {
      if (!newFields.includes(field)) {
        changes.removed.push({ field, value: oldData[field] });
      }
    });

    // Find modified fields
    oldFields.forEach(field => {
      if (newFields.includes(field) && JSON.stringify(oldData[field]) !== JSON.stringify(newData[field])) {
        changes.modified.push({
          field,
          oldValue: oldData[field],
          newValue: newData[field],
        });
      }
    });

    return changes;
  };

  const diff = useMemo(() => {
    if (!showDiff || !compareVersions.from || !compareVersions.to) return null;
    
    const fromData = compareVersions.from === 'current' 
      ? currentData 
      : versions.find(v => v.id === compareVersions.from)?.data;
    const toData = compareVersions.to === 'current'
      ? currentData
      : versions.find(v => v.id === compareVersions.to)?.data;
    
    return calculateDiff(toData, fromData);
  }, [showDiff, compareVersions, versions, currentData]);

  const handleViewDiff = (version) => {
    const versionIndex = versions.findIndex(v => v.id === version.id);
    const previousVersion = versions[versionIndex + 1];
    
    setCompareVersions({
      from: version.id,
      to: previousVersion ? previousVersion.id : null,
    });
    setSelectedVersion(version);
    setShowDiff(true);
  };

  const handleCompareWithCurrent = (version) => {
    setCompareVersions({
      from: 'current',
      to: version.id,
    });
    setSelectedVersion(version);
    setShowDiff(true);
  };

  const handleRestore = (version) => {
    if (window.confirm(
      language === 'nl' 
        ? 'Weet u zeker dat u deze versie wilt herstellen? De huidige gegevens worden overschreven.'
        : 'Are you sure you want to restore this version? Current data will be overwritten.'
    )) {
      onRestore?.(version);
      setShowDiff(false);
    }
  };

  const formatFieldName = (field) => {
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  const formatValue = (value) => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
  };

  return (
    <div className="version-history">
      <div className="version-header">
        <div className="version-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          <h3>{t('version.title')}</h3>
        </div>
        <p className="version-description">{t('version.description')}</p>
      </div>

      {/* Current Version */}
      <div className="current-version">
        <div className="version-badge current">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20,6 9,17 4,12"/>
          </svg>
          {t('version.current')}
        </div>
        <div className="version-meta">
          <span className="version-date">
            {currentData?.lastUpdated 
              ? new Date(currentData.lastUpdated).toLocaleString(language === 'nl' ? 'nl-NL' : 'en-US')
              : t('version.notSavedYet')}
          </span>
        </div>
      </div>

      {/* Previous Versions */}
      <div className="versions-section">
        <h4>{t('version.previous')}</h4>
        
        {versions.length > 0 ? (
          <div className="versions-list">
            {versions.map((version, index) => (
              <div key={version.id} className="version-item">
                <div className="version-info">
                  <div className="version-number">
                    v{versions.length - index}
                  </div>
                  <div className="version-details">
                    <span className="version-date">
                      {new Date(version.timestamp).toLocaleString(language === 'nl' ? 'nl-NL' : 'en-US')}
                    </span>
                    {version.createdBy && (
                      <span className="version-author">
                        {t('version.createdBy')}: {version.createdBy}
                      </span>
                    )}
                    {version.comment && (
                      <span className="version-comment">{version.comment}</span>
                    )}
                  </div>
                </div>
                <div className="version-actions">
                  <button 
                    className="btn btn-sm btn-secondary"
                    onClick={() => handleCompareWithCurrent(version)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="20" x2="18" y2="10"/>
                      <line x1="12" y1="20" x2="12" y2="4"/>
                      <line x1="6" y1="20" x2="6" y2="14"/>
                    </svg>
                    {t('version.viewDiff')}
                  </button>
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => handleRestore(version)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/>
                      <path d="M3 3v5h5"/>
                    </svg>
                    {t('version.restore')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-versions">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            <p>{t('version.noVersions')}</p>
          </div>
        )}
      </div>

      {/* Diff Modal */}
      {showDiff && diff && (
        <div className="diff-modal-overlay" onClick={() => setShowDiff(false)}>
          <div className="diff-modal" onClick={(e) => e.stopPropagation()}>
            <div className="diff-header">
              <h3>{t('version.comparing')}</h3>
              <button className="close-btn" onClick={() => setShowDiff(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="diff-content">
              <div className="diff-summary">
                <div className="diff-stat added">
                  <span className="stat-number">{diff.added.length}</span>
                  <span className="stat-label">{t('version.added')}</span>
                </div>
                <div className="diff-stat removed">
                  <span className="stat-number">{diff.removed.length}</span>
                  <span className="stat-label">{t('version.removed')}</span>
                </div>
                <div className="diff-stat modified">
                  <span className="stat-number">{diff.modified.length}</span>
                  <span className="stat-label">{t('version.modified')}</span>
                </div>
              </div>

              <div className="diff-details">
                {diff.added.length > 0 && (
                  <div className="diff-section">
                    <h4 className="diff-section-title added">
                      <span className="diff-icon">+</span>
                      {t('version.added')}
                    </h4>
                    <div className="diff-items">
                      {diff.added.map((item, i) => (
                        <div key={i} className="diff-item added">
                          <span className="diff-field">{formatFieldName(item.field)}</span>
                          <span className="diff-value">{formatValue(item.value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {diff.removed.length > 0 && (
                  <div className="diff-section">
                    <h4 className="diff-section-title removed">
                      <span className="diff-icon">−</span>
                      {t('version.removed')}
                    </h4>
                    <div className="diff-items">
                      {diff.removed.map((item, i) => (
                        <div key={i} className="diff-item removed">
                          <span className="diff-field">{formatFieldName(item.field)}</span>
                          <span className="diff-value">{formatValue(item.value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {diff.modified.length > 0 && (
                  <div className="diff-section">
                    <h4 className="diff-section-title modified">
                      <span className="diff-icon">~</span>
                      {t('version.modified')}
                    </h4>
                    <div className="diff-items">
                      {diff.modified.map((item, i) => (
                        <div key={i} className="diff-item modified">
                          <span className="diff-field">{formatFieldName(item.field)}</span>
                          <div className="diff-changes">
                            <div className="old-value">
                              <span className="change-label">-</span>
                              <span>{formatValue(item.oldValue)}</span>
                            </div>
                            <div className="new-value">
                              <span className="change-label">+</span>
                              <span>{formatValue(item.newValue)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {diff.added.length === 0 && diff.removed.length === 0 && diff.modified.length === 0 && (
                  <div className="no-changes">
                    <p>{t('version.noChangesFound')}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="diff-footer">
              <button className="btn btn-secondary" onClick={() => setShowDiff(false)}>
                {t('version.closeDiff')}
              </button>
              {selectedVersion && (
                <button className="btn btn-primary" onClick={() => handleRestore(selectedVersion)}>
                  {t('version.restore')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VersionHistory;
