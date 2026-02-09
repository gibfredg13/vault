import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './DigitalSigning.css';

const DigitalSigning = ({ document, docKey, onSign, onAddWitness }) => {
  const { t, language } = useLanguage();
  const [showWitnessForm, setShowWitnessForm] = useState(false);
  const [witnessData, setWitnessData] = useState({ name: '', email: '' });
  const [isVerifying, setIsVerifying] = useState(false);

  const signingStatus = document?.signing || {
    status: 'unsigned', // 'unsigned', 'pending', 'signed'
    signedBy: null,
    signedAt: null,
    signatureId: null,
    witnesses: [],
    verified: false,
  };

  const handleSign = async () => {
    setIsVerifying(true);
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const signatureData = {
      status: 'signed',
      signedBy: 'Account Holder',
      signedAt: new Date().toISOString(),
      signatureId: `ING-SIG-${Date.now().toString(36).toUpperCase()}`,
      verified: true,
      certificate: {
        issuer: 'ING Bank Digital Signing Authority',
        algorithm: 'RSA-SHA256',
        validFrom: new Date().toISOString(),
        validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      },
    };
    
    setIsVerifying(false);
    onSign?.(signatureData);
  };

  const handleAddWitness = () => {
    if (witnessData.name && witnessData.email) {
      const witness = {
        id: Date.now(),
        name: witnessData.name,
        email: witnessData.email,
        status: 'pending',
        requestedAt: new Date().toISOString(),
      };
      onAddWitness?.(witness);
      setWitnessData({ name: '', email: '' });
      setShowWitnessForm(false);
    }
  };

  const getStatusIcon = () => {
    switch (signingStatus.status) {
      case 'signed':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        );
      case 'pending':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        );
      default:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        );
    }
  };

  const getStatusText = () => {
    switch (signingStatus.status) {
      case 'signed': return t('signing.signed');
      case 'pending': return t('signing.pending');
      default: return t('signing.notSigned');
    }
  };

  const getStatusClass = () => {
    switch (signingStatus.status) {
      case 'signed': return 'status-signed';
      case 'pending': return 'status-pending';
      default: return 'status-unsigned';
    }
  };

  return (
    <div className="digital-signing">
      <div className="signing-header">
        <div className="signing-title">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
            <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
          </svg>
          <h3>{t('signing.title')}</h3>
        </div>
        <p className="signing-description">{t('signing.description')}</p>
      </div>

      <div className="signing-status-card">
        <div className="status-header">
          <span className="status-label">{t('signing.status')}</span>
          <div className={`status-badge ${getStatusClass()}`}>
            {getStatusIcon()}
            <span>{getStatusText()}</span>
          </div>
        </div>

        {signingStatus.status === 'signed' && (
          <div className="signature-details">
            <div className="signature-info">
              <div className="info-row">
                <span className="info-label">{t('signing.signedBy')}:</span>
                <span className="info-value">{signingStatus.signedBy}</span>
              </div>
              <div className="info-row">
                <span className="info-label">{t('signing.signedOn')}:</span>
                <span className="info-value">
                  {new Date(signingStatus.signedAt).toLocaleString(language === 'nl' ? 'nl-NL' : 'en-US')}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">{t('signing.signatureId')}:</span>
                <span className="info-value signature-id">{signingStatus.signatureId}</span>
              </div>
            </div>

            {signingStatus.verified && (
              <div className="verified-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <span>{t('signing.verified')}</span>
              </div>
            )}

            {signingStatus.certificate && (
              <div className="certificate-info">
                <h4>{t('signing.certificateInfo')}</h4>
                <div className="certificate-details">
                  <span>Issuer: {signingStatus.certificate.issuer}</span>
                  <span>Algorithm: {signingStatus.certificate.algorithm}</span>
                  <span>Valid until: {new Date(signingStatus.certificate.validUntil).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {signingStatus.status !== 'signed' && (
          <div className="signing-actions">
            <button 
              className="btn btn-primary sign-btn"
              onClick={handleSign}
              disabled={isVerifying || !document?.completed}
            >
              {isVerifying ? (
                <>
                  <span className="spinner"></span>
                  {t('signing.verifyFirst')}
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                  </svg>
                  {t('signing.signDocument')}
                </>
              )}
            </button>
            {!document?.completed && (
              <p className="signing-note">
                {language === 'nl' 
                  ? 'Vul eerst het document in om te kunnen ondertekenen.'
                  : 'Complete the document first to enable signing.'}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Witnesses Section */}
      <div className="witnesses-section">
        <div className="witnesses-header">
          <h4>{t('signing.witnesses')}</h4>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setShowWitnessForm(!showWitnessForm)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            {t('signing.addWitness')}
          </button>
        </div>

        {showWitnessForm && (
          <div className="witness-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t('signing.witnessName')}</label>
                <input
                  type="text"
                  className="form-input"
                  value={witnessData.name}
                  onChange={(e) => setWitnessData({ ...witnessData, name: e.target.value })}
                  placeholder={t('signing.fullName')}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t('signing.witnessEmail')}</label>
                <input
                  type="email"
                  className="form-input"
                  value={witnessData.email}
                  onChange={(e) => setWitnessData({ ...witnessData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleAddWitness}>
                {t('signing.requestSignature')}
              </button>
              <button className="btn btn-secondary" onClick={() => setShowWitnessForm(false)}>
                {t('common.cancel')}
              </button>
            </div>
          </div>
        )}

        {signingStatus.witnesses && signingStatus.witnesses.length > 0 ? (
          <div className="witnesses-list">
            {signingStatus.witnesses.map((witness) => (
              <div key={witness.id} className="witness-item">
                <div className="witness-avatar">
                  {witness.name.charAt(0).toUpperCase()}
                </div>
                <div className="witness-info">
                  <span className="witness-name">{witness.name}</span>
                  <span className="witness-email">{witness.email}</span>
                </div>
                <div className={`witness-status ${witness.status}`}>
                  {witness.status === 'signed' ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12,6 12,12 16,14"/>
                    </svg>
                  )}n                  <span>{witness.status === 'signed' ? 
                    t('signing.witnessStatusSigned') : 
                    t('signing.witnessStatusPending')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-witnesses">
            {t('signing.noWitnessesYet')}
          </p>
        )}
      </div>
    </div>
  );
};

export default DigitalSigning;
