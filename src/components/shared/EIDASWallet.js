import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './EIDASWallet.css';

const EIDASWallet = ({ isOpen, onClose, onImportDocument, onSignDocument, onShareDocument }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('wallet'); // 'wallet', 'import', 'sign', 'share', 'verify'
  const [selectedCredential, setSelectedCredential] = useState(null);
  const [importSource, setImportSource] = useState('digid'); // 'digid', 'rdw', 'duo', 'kvk', 'belastingdienst'
  const [isProcessing, setIsProcessing] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  // Simulated wallet credentials (eIDAS compliant)
  const [walletCredentials, setWalletCredentials] = useState([
    {
      id: 'nl-id-001',
      type: 'dutchId',
      name: 'Nederlandse Identiteitskaart',
      nameEn: 'Dutch National ID Card',
      issuer: 'Rijksdienst voor Identiteitsgegevens (RvIG)',
      issuerLogo: '🇳🇱',
      issuedDate: '2023-03-15',
      expiryDate: '2033-03-15',
      status: 'valid',
      eidasLevel: 'high',
      verified: true,
      attributes: {
        bsn: '***-***-123',
        fullName: 'Jan de Vries',
        dateOfBirth: '1985-06-20',
        nationality: 'Nederlandse',
        documentNumber: 'SPECI2021',
        placeOfBirth: 'Amsterdam',
      },
    },
    {
      id: 'nl-dl-001',
      type: 'drivingLicense',
      name: 'Rijbewijs',
      nameEn: 'Dutch Driving License',
      issuer: 'Rijksdienst voor het Wegverkeer (RDW)',
      issuerLogo: '🚗',
      issuedDate: '2020-08-10',
      expiryDate: '2030-08-10',
      status: 'valid',
      eidasLevel: 'substantial',
      verified: true,
      attributes: {
        categories: 'A, B, BE',
        licenseNumber: '****5678',
        validFrom: '2020-08-10',
      },
    },
    {
      id: 'nl-diploma-001',
      type: 'diploma',
      name: 'HBO Diploma',
      nameEn: 'Bachelor Degree Certificate',
      issuer: 'DUO (Dienst Uitvoering Onderwijs)',
      issuerLogo: '🎓',
      issuedDate: '2010-07-01',
      expiryDate: null,
      status: 'valid',
      eidasLevel: 'substantial',
      verified: true,
      attributes: {
        degree: 'Bachelor of Science',
        institution: 'Hogeschool van Amsterdam',
        field: 'Informatica',
        graduationDate: '2010-06-15',
      },
    },
  ]);

  // Available import sources
  const importSources = [
    {
      id: 'digid',
      name: 'DigiD',
      description: t('eidas.sources.digidDesc'),
      icon: '🔐',
      documents: ['dutchId', 'passport', 'bsnVerification'],
      eidasLevel: 'high',
    },
    {
      id: 'rdw',
      name: 'RDW',
      description: t('eidas.sources.rdwDesc'),
      icon: '🚗',
      documents: ['drivingLicense', 'vehicleRegistration'],
      eidasLevel: 'substantial',
    },
    {
      id: 'duo',
      name: 'DUO',
      description: t('eidas.sources.duoDesc'),
      icon: '🎓',
      documents: ['diploma', 'academicRecords'],
      eidasLevel: 'substantial',
    },
    {
      id: 'kvk',
      name: 'KVK',
      description: t('eidas.sources.kvkDesc'),
      icon: '🏢',
      documents: ['businessRegistration', 'companyExtract'],
      eidasLevel: 'substantial',
    },
    {
      id: 'belastingdienst',
      name: 'Belastingdienst',
      description: t('eidas.sources.belastingdienstDesc'),
      icon: '📊',
      documents: ['taxDeclaration', 'incomeStatement'],
      eidasLevel: 'high',
    },
    {
      id: 'gemeente',
      name: 'Gemeente',
      description: t('eidas.sources.gemeenteDesc'),
      icon: '🏛️',
      documents: ['birthCertificate', 'marriageCertificate', 'residenceProof'],
      eidasLevel: 'high',
    },
  ];

  // Signature types available
  const signatureTypes = [
    {
      id: 'ses',
      name: t('eidas.signature.ses'),
      description: t('eidas.signature.sesDesc'),
      level: 'basic',
      icon: '✍️',
    },
    {
      id: 'aes',
      name: t('eidas.signature.aes'),
      description: t('eidas.signature.aesDesc'),
      level: 'advanced',
      icon: '🔏',
    },
    {
      id: 'qes',
      name: t('eidas.signature.qes'),
      description: t('eidas.signature.qesDesc'),
      level: 'qualified',
      icon: '✅',
      recommended: true,
    },
  ];

  const handleImportCredential = async () => {
    setIsProcessing(true);
    // Simulate import process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newCredential = {
      id: `import-${Date.now()}`,
      type: 'imported',
      name: `Document from ${importSources.find(s => s.id === importSource)?.name}`,
      issuer: importSources.find(s => s.id === importSource)?.name,
      issuerLogo: importSources.find(s => s.id === importSource)?.icon,
      issuedDate: new Date().toISOString().split('T')[0],
      expiryDate: null,
      status: 'valid',
      eidasLevel: importSources.find(s => s.id === importSource)?.eidasLevel || 'substantial',
      verified: true,
      attributes: {},
    };
    
    setWalletCredentials(prev => [...prev, newCredential]);
    setIsProcessing(false);
    onImportDocument?.(newCredential);
  };

  const handleVerifyDocument = async (credential) => {
    setIsProcessing(true);
    setVerificationResult(null);
    
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setVerificationResult({
      credential: credential.id,
      status: 'verified',
      timestamp: new Date().toISOString(),
      verifier: 'ING eIDAS Verification Service',
      trustChain: [
        { name: 'Root CA: Netherlands PKI Government', status: 'valid' },
        { name: 'Intermediate: RvIG Signing CA', status: 'valid' },
        { name: 'Issuer Certificate', status: 'valid' },
      ],
      eidasCompliance: {
        level: credential.eidasLevel,
        regulation: 'EU 2024/1183',
        framework: 'eIDAS 2.0',
      },
    });
    
    setIsProcessing(false);
  };

  const getEidasBadge = (level) => {
    const badges = {
      high: { color: '#22C55E', label: 'High', icon: '🛡️' },
      substantial: { color: '#3B82F6', label: 'Substantial', icon: '🔒' },
      low: { color: '#F59E0B', label: 'Low', icon: '🔓' },
    };
    return badges[level] || badges.low;
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="eidas-wallet-overlay" onClick={handleOverlayClick}>
      <div className="eidas-wallet-modal">
        <div className="eidas-header">
          <div className="eidas-header-content">
            <div className="eidas-logo">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                <rect x="3" y="4" width="18" height="16" rx="2"/>
                <circle cx="12" cy="10" r="3"/>
                <path d="M7 16h10"/>
                <path d="M9 20l3-4 3 4"/>
              </svg>
              <div className="eu-badge">
                <span>🇪🇺</span>
                <span className="eidas-text">eIDAS 2.0</span>
              </div>
            </div>
            <div>
              <h2>{t('eidas.title')}</h2>
              <p>{t('eidas.subtitle')}</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="eidas-tabs">
          <button 
            className={`eidas-tab ${activeTab === 'wallet' ? 'active' : ''}`}
            onClick={() => setActiveTab('wallet')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="M22 10H2"/>
            </svg>
            {t('eidas.tabs.wallet')}
          </button>
          <button 
            className={`eidas-tab ${activeTab === 'import' ? 'active' : ''}`}
            onClick={() => setActiveTab('import')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17,8 12,3 7,8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            {t('eidas.tabs.import')}
          </button>
          <button 
            className={`eidas-tab ${activeTab === 'sign' ? 'active' : ''}`}
            onClick={() => setActiveTab('sign')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            {t('eidas.tabs.sign')}
          </button>
          <button 
            className={`eidas-tab ${activeTab === 'share' ? 'active' : ''}`}
            onClick={() => setActiveTab('share')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3"/>
              <circle cx="6" cy="12" r="3"/>
              <circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
            {t('eidas.tabs.share')}
          </button>
          <button 
            className={`eidas-tab ${activeTab === 'verify' ? 'active' : ''}`}
            onClick={() => setActiveTab('verify')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
            {t('eidas.tabs.verify')}
          </button>
        </div>

        <div className="eidas-content">
          {/* Wallet Tab */}
          {activeTab === 'wallet' && (
            <div className="wallet-content">
              <div className="wallet-header">
                <h3>{t('eidas.wallet.yourCredentials')}</h3>
                <div className="wallet-stats">
                  <span className="stat-item">
                    <strong>{walletCredentials.length}</strong> {t('eidas.wallet.credentials')}
                  </span>
                  <span className="stat-item verified">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    {walletCredentials.filter(c => c.verified).length} {t('eidas.wallet.verified')}
                  </span>
                </div>
              </div>

              <div className="credentials-grid">
                {walletCredentials.map((credential) => {
                  const badge = getEidasBadge(credential.eidasLevel);
                  return (
                    <div 
                      key={credential.id} 
                      className={`credential-card ${selectedCredential?.id === credential.id ? 'selected' : ''}`}
                      onClick={() => setSelectedCredential(credential)}
                    >
                      <div className="credential-header">
                        <span className="credential-issuer-logo">{credential.issuerLogo}</span>
                        <div className="credential-badges">
                          {credential.verified && (
                            <span className="verified-badge">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3">
                                <polyline points="20,6 9,17 4,12"/>
                              </svg>
                            </span>
                          )}
                          <span 
                            className="eidas-level-badge" 
                            style={{ backgroundColor: badge.color }}
                          >
                            {badge.icon} {badge.label}
                          </span>
                        </div>
                      </div>
                      <h4 className="credential-name">{credential.name}</h4>
                      <p className="credential-issuer">{credential.issuer}</p>
                      <div className="credential-meta">
                        <span className="credential-date">
                          {t('eidas.wallet.issued')}: {new Date(credential.issuedDate).toLocaleDateString()}
                        </span>
                        {credential.expiryDate && (
                          <span className={`credential-expiry ${new Date(credential.expiryDate) < new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) ? 'expiring-soon' : ''}`}>
                            {t('eidas.wallet.expires')}: {new Date(credential.expiryDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <div className={`credential-status status-${credential.status}`}>
                        {credential.status === 'valid' ? t('eidas.wallet.statusValid') : t('eidas.wallet.statusExpired')}
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedCredential && (
                <div className="credential-details">
                  <h4>{t('eidas.wallet.credentialDetails')}</h4>
                  <div className="details-grid">
                    {Object.entries(selectedCredential.attributes).map(([key, value]) => (
                      <div key={key} className="detail-item">
                        <span className="detail-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="detail-value">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="credential-actions">
                    <button className="action-btn primary" onClick={() => setActiveTab('share')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="18" cy="5" r="3"/>
                        <circle cx="6" cy="12" r="3"/>
                        <circle cx="18" cy="19" r="3"/>
                      </svg>
                      {t('eidas.wallet.shareCredential')}
                    </button>
                    <button className="action-btn secondary" onClick={() => handleVerifyDocument(selectedCredential)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                        <polyline points="22,4 12,14.01 9,11.01"/>
                      </svg>
                      {t('eidas.wallet.reverify')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Import Tab */}
          {activeTab === 'import' && (
            <div className="import-content">
              <div className="import-header">
                <h3>{t('eidas.import.title')}</h3>
                <p>{t('eidas.import.description')}</p>
              </div>

              <div className="import-sources-grid">
                {importSources.map((source) => {
                  const badge = getEidasBadge(source.eidasLevel);
                  return (
                    <div 
                      key={source.id}
                      className={`import-source-card ${importSource === source.id ? 'selected' : ''}`}
                      onClick={() => setImportSource(source.id)}
                    >
                      <div className="source-header">
                        <span className="source-icon">{source.icon}</span>
                        <span 
                          className="eidas-level-badge small" 
                          style={{ backgroundColor: badge.color }}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <h4>{source.name}</h4>
                      <p>{source.description}</p>
                      <div className="source-documents">
                        {source.documents.slice(0, 3).map((doc, idx) => (
                          <span key={idx} className="doc-tag">{t(`eidas.docTypes.${doc}`)}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="import-action">
                <div className="digid-connect">
                  <div className="digid-info">
                    <img 
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%23F36421'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='24' font-weight='bold'%3EDiD%3C/text%3E%3C/svg%3E" 
                      alt="DigiD"
                      className="digid-logo"
                    />
                    <div>
                      <h4>{t('eidas.import.connectWith')} {importSources.find(s => s.id === importSource)?.name}</h4>
                      <p>{t('eidas.import.secureConnection')}</p>
                    </div>
                  </div>
                  <button 
                    className="import-btn"
                    onClick={handleImportCredential}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <span className="spinner"></span>
                        {t('eidas.import.connecting')}
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                          <polyline points="17,8 12,3 7,8"/>
                          <line x1="12" y1="3" x2="12" y2="15"/>
                        </svg>
                        {t('eidas.import.importNow')}
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="eidas-info-box">
                <div className="info-icon">🇪🇺</div>
                <div>
                  <h4>{t('eidas.import.eidasCompliant')}</h4>
                  <p>{t('eidas.import.eidasCompliantDesc')}</p>
                </div>
              </div>
            </div>
          )}

          {/* Sign Tab */}
          {activeTab === 'sign' && (
            <div className="sign-content">
              <div className="sign-header">
                <h3>{t('eidas.sign.title')}</h3>
                <p>{t('eidas.sign.description')}</p>
              </div>

              <div className="signature-types">
                {signatureTypes.map((sigType) => (
                  <div 
                    key={sigType.id}
                    className={`signature-type-card ${sigType.recommended ? 'recommended' : ''}`}
                  >
                    {sigType.recommended && (
                      <span className="recommended-badge">{t('eidas.sign.recommended')}</span>
                    )}
                    <div className="sig-header">
                      <span className="sig-icon">{sigType.icon}</span>
                      <div className={`sig-level level-${sigType.level}`}>{sigType.level}</div>
                    </div>
                    <h4>{sigType.name}</h4>
                    <p>{sigType.description}</p>
                    <button className="select-sig-btn">
                      {t('eidas.sign.useSignature')}
                    </button>
                  </div>
                ))}
              </div>

              <div className="sign-documents">
                <h4>{t('eidas.sign.pendingDocuments')}</h4>
                <div className="pending-docs-list">
                  <div className="pending-doc-item">
                    <div className="doc-info">
                      <span className="doc-icon">📜</span>
                      <div>
                        <h5>{t('doc.will')}</h5>
                        <p>{t('eidas.sign.awaitingSignature')}</p>
                      </div>
                    </div>
                    <button className="sign-now-btn" onClick={() => onSignDocument?.('will')}>
                      {t('eidas.sign.signNow')}
                    </button>
                  </div>
                  <div className="pending-doc-item">
                    <div className="doc-info">
                      <span className="doc-icon">⚖️</span>
                      <div>
                        <h5>{t('doc.powerOfAttorney')}</h5>
                        <p>{t('eidas.sign.awaitingSignature')}</p>
                      </div>
                    </div>
                    <button className="sign-now-btn" onClick={() => onSignDocument?.('powerOfAttorney')}>
                      {t('eidas.sign.signNow')}
                    </button>
                  </div>
                </div>
              </div>

              <div className="qes-info">
                <div className="qes-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                </div>
                <div>
                  <h4>{t('eidas.sign.qesInfo')}</h4>
                  <p>{t('eidas.sign.qesInfoDesc')}</p>
                  <a href="#" className="learn-more">{t('common.learnMore')} →</a>
                </div>
              </div>
            </div>
          )}

          {/* Share Tab */}
          {activeTab === 'share' && (
            <div className="share-content">
              <div className="share-header">
                <h3>{t('eidas.share.title')}</h3>
                <p>{t('eidas.share.description')}</p>
              </div>

              <div className="share-options">
                <div className="share-option-card">
                  <div className="option-header">
                    <span className="option-icon">🏛️</span>
                    <h4>{t('eidas.share.governmentServices')}</h4>
                  </div>
                  <p>{t('eidas.share.governmentServicesDesc')}</p>
                  <div className="service-list">
                    <span className="service-tag">DigiD Machtigen</span>
                    <span className="service-tag">MijnOverheid</span>
                    <span className="service-tag">Belastingdienst</span>
                  </div>
                  <button className="share-btn">{t('eidas.share.shareWith')}</button>
                </div>

                <div className="share-option-card">
                  <div className="option-header">
                    <span className="option-icon">🏦</span>
                    <h4>{t('eidas.share.financialInstitutions')}</h4>
                  </div>
                  <p>{t('eidas.share.financialInstitutionsDesc')}</p>
                  <div className="service-list">
                    <span className="service-tag">ING</span>
                    <span className="service-tag">ABN AMRO</span>
                    <span className="service-tag">Rabobank</span>
                  </div>
                  <button className="share-btn">{t('eidas.share.shareWith')}</button>
                </div>

                <div className="share-option-card">
                  <div className="option-header">
                    <span className="option-icon">📋</span>
                    <h4>{t('eidas.share.professionals')}</h4>
                  </div>
                  <p>{t('eidas.share.professionalsDesc')}</p>
                  <div className="service-list">
                    <span className="service-tag">{t('eidas.share.notary')}</span>
                    <span className="service-tag">{t('eidas.share.lawyer')}</span>
                    <span className="service-tag">{t('eidas.share.accountant')}</span>
                  </div>
                  <button className="share-btn">{t('eidas.share.shareWith')}</button>
                </div>
              </div>

              <div className="selective-disclosure">
                <h4>{t('eidas.share.selectiveDisclosure')}</h4>
                <p>{t('eidas.share.selectiveDisclosureDesc')}</p>
                <div className="disclosure-options">
                  <label className="disclosure-item">
                    <input type="checkbox" defaultChecked />
                    <span>{t('eidas.share.fullName')}</span>
                  </label>
                  <label className="disclosure-item">
                    <input type="checkbox" defaultChecked />
                    <span>{t('eidas.share.dateOfBirth')}</span>
                  </label>
                  <label className="disclosure-item">
                    <input type="checkbox" />
                    <span>{t('eidas.share.bsnNumber')}</span>
                  </label>
                  <label className="disclosure-item">
                    <input type="checkbox" />
                    <span>{t('eidas.share.address')}</span>
                  </label>
                  <label className="disclosure-item">
                    <input type="checkbox" defaultChecked />
                    <span>{t('eidas.share.ageVerification')}</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Verify Tab */}
          {activeTab === 'verify' && (
            <div className="verify-content">
              <div className="verify-header">
                <h3>{t('eidas.verify.title')}</h3>
                <p>{t('eidas.verify.description')}</p>
              </div>

              <div className="verify-upload">
                <div className="upload-zone">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="17,8 12,3 7,8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <h4>{t('eidas.verify.uploadDocument')}</h4>
                  <p>{t('eidas.verify.uploadDocumentDesc')}</p>
                  <button className="upload-btn">{t('eidas.verify.selectFile')}</button>
                </div>
              </div>

              {verificationResult && (
                <div className="verification-result">
                  <div className="result-header success">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    <div>
                      <h4>{t('eidas.verify.verified')}</h4>
                      <p>{t('eidas.verify.verifiedAt')} {new Date(verificationResult.timestamp).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="trust-chain">
                    <h5>{t('eidas.verify.trustChain')}</h5>
                    <div className="chain-items">
                      {verificationResult.trustChain.map((item, idx) => (
                        <div key={idx} className="chain-item">
                          <span className="chain-status valid">✓</span>
                          <span className="chain-name">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="eidas-compliance">
                    <h5>{t('eidas.verify.eidasCompliance')}</h5>
                    <div className="compliance-details">
                      <div className="compliance-item">
                        <span className="label">{t('eidas.verify.assuranceLevel')}</span>
                        <span className={`value level-${verificationResult.eidasCompliance.level}`}>
                          {verificationResult.eidasCompliance.level.toUpperCase()}
                        </span>
                      </div>
                      <div className="compliance-item">
                        <span className="label">{t('eidas.verify.regulation')}</span>
                        <span className="value">{verificationResult.eidasCompliance.regulation}</span>
                      </div>
                      <div className="compliance-item">
                        <span className="label">{t('eidas.verify.framework')}</span>
                        <span className="value">{verificationResult.eidasCompliance.framework}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="verify-credentials-list">
                <h4>{t('eidas.verify.verifyExisting')}</h4>
                <div className="credentials-to-verify">
                  {walletCredentials.map((credential) => (
                    <div key={credential.id} className="verify-credential-item">
                      <div className="cred-info">
                        <span className="cred-icon">{credential.issuerLogo}</span>
                        <div>
                          <h5>{credential.name}</h5>
                          <p>{credential.issuer}</p>
                        </div>
                      </div>
                      <button 
                        className="verify-btn"
                        onClick={() => handleVerifyDocument(credential)}
                        disabled={isProcessing}
                      >
                        {isProcessing ? t('eidas.verify.verifying') : t('eidas.verify.verify')}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="eidas-footer">
          <div className="footer-info">
            <span className="eu-flag">🇪🇺</span>
            <span>{t('eidas.footer.compliant')}</span>
          </div>
          <div className="footer-links">
            <a href="#">{t('eidas.footer.privacy')}</a>
            <a href="#">{t('eidas.footer.terms')}</a>
            <a href="#">{t('eidas.footer.help')}</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EIDASWallet;
