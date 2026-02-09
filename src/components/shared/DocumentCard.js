import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './DocumentCard.css';

const DocumentCard = ({ docKey, document, category, basePath }) => {
  const { t } = useLanguage();
  
  const getStatusBadge = () => {
    if (document.completed) {
      return <span className="doc-status-badge completed">{t('document.completed')}</span>;
    }
    return <span className="doc-status-badge pending">{t('document.notStarted')}</span>;
  };

  const getIcon = () => {
    // Map document types to icons
    const iconMap = {
      // Legal
      will: '📜',
      powerOfAttorney: '⚖️',
      healthcarePOA: '🏥',
      advanceDirective: '📋',
      childrenCare: '👶',
      petCare: '🐾',
      beneficiaryDesignations: '👥',
      birthCertificate: '📄',
      marriageCertificate: '💍',
      divorceDecree: '📑',
      passport: '🛂',
      dutchId: '🪪',
      bsnVerification: '🔢',
      licenses: '🪪',
      citizenshipPapers: '🏛️',
      employmentContracts: '💼',
      medicalRecords: '🩺',
      medicalPrescriptions: '💊',
      funeralPreferences: '🕯️',
      organDonation: '❤️',
      obituary: '📰',
      livingTrust: '🏦',
      bequeathments: '🎁',
      conditionalGifts: '🎀',
      // Financial
      lifeInsurance: '🛡️',
      annuityContracts: '📊',
      retirementAccounts: '🏖️',
      investmentAccounts: '📈',
      bankAccounts: '🏦',
      creditCards: '💳',
      loanDocuments: '📝',
      propertyDeeds: '🏠',
      rentalAgreements: '🔑',
      vehicleTitles: '🚗',
      warranties: '✅',
      digitalReceipts: '🧾',
      // Digital
      onlineAccounts: '🌐',
      mobileBackup: '📱',
      socialMedia: '💬',
      emailCredentials: '📧',
      authenticatorKeys: '🔐',
      passwords: '🔑',
      bookmarks: '🔖',
      domainNames: '🌍',
      digitalMedia: '🎵',
      onlineContacts: '📇',
      onlinePurchases: '🛒',
      // Crypto
      cryptoWallets: '₿',
      cryptoRecovery: '🔑',
      cryptoExchanges: '💱',
      // Academic
      diplomaCertificates: '🎓',
      professionalCertifications: '📜',
      academicTranscripts: '📚',
    };
    return iconMap[docKey] || '📄';
  };

  return (
    <Link to={`${basePath}/${docKey}`} className="document-card">
      <div className="doc-card-header">
        <span className="doc-icon">{getIcon()}</span>
        {getStatusBadge()}
      </div>
      <h3 className="doc-title">{document.title}</h3>
      <div className="doc-card-footer">
        {document.files && document.files.length > 0 && (
          <span className="doc-files-count">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            {document.files.length} {document.files.length !== 1 ? t('document.files') : t('document.file')}
          </span>
        )}
        {document.lastUpdated && (
          <span className="doc-updated">
            {t('document.updated')} {new Date(document.lastUpdated).toLocaleDateString()}
          </span>
        )}
        <span className="doc-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default DocumentCard;
