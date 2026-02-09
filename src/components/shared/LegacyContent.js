import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './LegacyContent.css';

const LegacyContent = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('messages');
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showLetterModal, setShowLetterModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState(null);

  // Demo family accounts with bank details
  const familyAccounts = [
    {
      id: 1,
      name: 'Emma Pietersen',
      relationship: 'spouse',
      accountNumber: 'NL91 INGB 0001 2345 67',
      accountName: 'E. Pietersen',
      email: 'emma.pietersen@email.nl',
      phone: '+31 6 12345678',
      avatar: '👩',
    },
    {
      id: 2,
      name: 'Lucas Pietersen',
      relationship: 'son',
      accountNumber: 'NL91 INGB 0002 3456 78',
      accountName: 'L. Pietersen',
      email: 'lucas.pietersen@email.nl',
      phone: '+31 6 23456789',
      avatar: '👨',
      dateOfBirth: '2001-03-15',
    },
    {
      id: 3,
      name: 'Sophie Pietersen',
      relationship: 'daughter',
      accountNumber: 'NL91 INGB 0003 4567 89',
      accountName: 'S. Pietersen',
      email: 'sophie.pietersen@email.nl',
      phone: '+31 6 34567890',
      avatar: '👩',
      dateOfBirth: '2004-07-22',
    },
    {
      id: 4,
      name: 'Thomas Pietersen',
      relationship: 'grandson',
      accountNumber: 'NL91 INGB 0004 5678 90',
      accountName: 'T. Pietersen (minderjarig)',
      email: null,
      phone: null,
      avatar: '👦',
      dateOfBirth: '2020-11-10',
      guardian: 'Lucas Pietersen',
    },
    {
      id: 5,
      name: 'Eva Pietersen',
      relationship: 'granddaughter',
      accountNumber: 'NL91 INGB 0005 6789 01',
      accountName: 'E. Pietersen (minderjarig)',
      email: null,
      phone: null,
      avatar: '👧',
      dateOfBirth: '2022-05-03',
      guardian: 'Lucas Pietersen',
    },
  ];

  const videoMessages = [
    {
      id: 1,
      title: 'Bericht aan Emma',
      recipientId: 1,
      accountNumber: 'NL91 INGB 0001 2345 67',
      duration: '3:42',
      recordedAt: '2025-12-15',
      thumbnail: '🎬',
      releaseCondition: 'upon_death',
    },
    {
      id: 2,
      title: 'Bericht aan Lucas & Sophie',
      recipientId: 2,
      additionalRecipients: [3],
      accountNumber: 'NL91 INGB 0002 3456 78 / NL91 INGB 0003 4567 89',
      duration: '5:18',
      recordedAt: '2025-11-20',
      thumbnail: '🎬',
      releaseCondition: 'upon_death',
    },
    {
      id: 3,
      title: 'Jubileum bericht',
      recipientId: 1,
      accountNumber: 'NL91 INGB 0001 2345 67',
      duration: '2:15',
      recordedAt: '2025-10-01',
      thumbnail: '🎬',
      releaseCondition: 'scheduled',
      scheduledDate: '2030-06-15',
    },
    {
      id: 4,
      title: 'Voor mijn kleinzoon Thomas',
      recipientId: 4,
      accountNumber: 'NL91 INGB 0004 5678 90',
      duration: '4:30',
      recordedAt: '2026-01-05',
      thumbnail: '🎬',
      releaseCondition: 'milestone',
      milestone: '18th_birthday',
    },
  ];

  // Milestone-based bank accounts
  const milestoneAccounts = [
    {
      id: 1,
      beneficiaryId: 4,
      accountNumber: 'NL91 INGB 7777 8888 01',
      accountName: 'T. Pietersen - Studierekening',
      balance: 25000,
      milestone: '18th_birthday',
      milestoneDate: '2038-11-10',
      status: 'active',
      description: 'Vrijkomt bij 18e verjaardag voor studie/opleiding',
    },
    {
      id: 2,
      beneficiaryId: 4,
      accountNumber: 'NL91 INGB 7777 8888 02',
      accountName: 'T. Pietersen - Eerste Huis',
      balance: 50000,
      milestone: 'first_home',
      milestoneDate: null,
      status: 'active',
      description: 'Vrijkomt bij aankoop eerste woning',
    },
    {
      id: 3,
      beneficiaryId: 5,
      accountNumber: 'NL91 INGB 7777 8888 03',
      accountName: 'E. Pietersen - Studierekening',
      balance: 25000,
      milestone: '18th_birthday',
      milestoneDate: '2040-05-03',
      status: 'active',
      description: 'Vrijkomt bij 18e verjaardag voor studie/opleiding',
    },
    {
      id: 4,
      beneficiaryId: 2,
      accountNumber: 'NL91 INGB 7777 8888 04',
      accountName: 'L. Pietersen - Huwelijksgeschenk',
      balance: 15000,
      milestone: 'marriage',
      milestoneDate: null,
      status: 'active',
      description: 'Vrijkomt bij huwelijk',
    },
    {
      id: 5,
      beneficiaryId: 3,
      accountNumber: 'NL91 INGB 7777 8888 05',
      accountName: 'S. Pietersen - 30e verjaardag',
      balance: 20000,
      milestone: '30th_birthday',
      milestoneDate: '2034-07-22',
      status: 'active',
      description: 'Vrijkomt bij 30e verjaardag',
    },
  ];

  const milestoneTypes = {
    '18th_birthday': { label: '18e verjaardag', labelEn: '18th Birthday', icon: '🎂' },
    '21st_birthday': { label: '21e verjaardag', labelEn: '21st Birthday', icon: '🎂' },
    '25th_birthday': { label: '25e verjaardag', labelEn: '25th Birthday', icon: '🎂' },
    '30th_birthday': { label: '30e verjaardag', labelEn: '30th Birthday', icon: '🎂' },
    'graduation': { label: 'Afstuderen', labelEn: 'Graduation', icon: '🎓' },
    'first_job': { label: 'Eerste baan', labelEn: 'First Job', icon: '💼' },
    'marriage': { label: 'Huwelijk', labelEn: 'Marriage', icon: '💒' },
    'first_home': { label: 'Eerste woning', labelEn: 'First Home', icon: '🏠' },
    'first_child': { label: 'Eerste kind', labelEn: 'First Child', icon: '👶' },
    'retirement': { label: 'Pensioen', labelEn: 'Retirement', icon: '🌴' },
    'upon_death': { label: 'Na overlijden', labelEn: 'Upon Death', icon: '🕊️' },
  };

  const getRecipientInfo = (recipientId) => {
    return familyAccounts.find(acc => acc.id === recipientId);
  };

  const getRelationshipLabel = (relationship) => {
    const labels = {
      spouse: t('legacy.spouse') || 'Echtgeno(o)t(e)',
      son: t('legacy.son') || 'Zoon',
      daughter: t('legacy.daughter') || 'Dochter',
      grandson: t('legacy.grandson') || 'Kleinzoon',
      granddaughter: t('legacy.granddaughter') || 'Kleindochter',
    };
    return labels[relationship] || relationship;
  };

  const letters = [
    {
      id: 1,
      title: 'Brief aan mijn kinderen',
      recipients: ['Lucas Pietersen', 'Sophie Pietersen'],
      createdAt: '2025-12-01',
      updatedAt: '2026-01-10',
      releaseCondition: 'upon_death',
      preview: 'Lieve Lucas en Sophie, als jullie dit lezen...',
    },
    {
      id: 2,
      title: 'Instructies voor de executor',
      recipients: ['Mr. H.J. Jansen'],
      createdAt: '2025-11-15',
      updatedAt: '2025-11-15',
      releaseCondition: 'upon_death',
      preview: 'Geachte Mr. Jansen, hierbij de instructies...',
    },
    {
      id: 3,
      title: 'Afscheidsbericht vrienden',
      recipients: ['Vrienden'],
      createdAt: '2025-09-20',
      updatedAt: '2025-12-05',
      releaseCondition: 'upon_death',
      preview: 'Beste vrienden, het leven is een reis...',
    },
  ];

  const photoAlbums = [
    {
      id: 1,
      title: 'Familie herinneringen',
      photoCount: 127,
      recipient: 'Alle familieleden',
      coverEmoji: '👨‍👩‍👧‍👦',
    },
    {
      id: 2,
      title: 'Onze reizen samen',
      photoCount: 84,
      recipient: 'Emma Pietersen',
      coverEmoji: '✈️',
    },
    {
      id: 3,
      title: 'Kindertijd Lucas',
      photoCount: 56,
      recipient: 'Lucas Pietersen',
      coverEmoji: '👶',
    },
  ];

  const memoryTimeline = [
    { year: '1975', title: 'Geboren in Amsterdam', type: 'milestone' },
    { year: '1993', title: 'Afgestudeerd TU Delft', type: 'education' },
    { year: '1997', title: 'Getrouwd met Emma', type: 'milestone' },
    { year: '2001', title: 'Lucas geboren', type: 'family' },
    { year: '2004', title: 'Sophie geboren', type: 'family' },
    { year: '2010', title: 'Huis gekocht in Utrecht', type: 'milestone' },
    { year: '2020', title: 'Begonnen met ING Vault', type: 'milestone' },
  ];

  return (
    <div className="legacy-content">
      <div className="legacy-header">
        <div className="legacy-header-content">
          <div className="legacy-icon">💝</div>
          <div>
            <h1>{t('legacy.title')}</h1>
            <p>{t('legacy.description')}</p>
          </div>
        </div>
      </div>

      <div className="legacy-tabs">
        <button 
          className={`legacy-tab ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          <span className="tab-icon">🎬</span>
          {t('legacy.videoMessages')}
        </button>
        <button 
          className={`legacy-tab ${activeTab === 'letters' ? 'active' : ''}`}
          onClick={() => setActiveTab('letters')}
        >
          <span className="tab-icon">✉️</span>
          {t('legacy.letters')}
        </button>
        <button 
          className={`legacy-tab ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          <span className="tab-icon">📷</span>
          {t('legacy.photoAlbums')}
        </button>
        <button 
          className={`legacy-tab ${activeTab === 'milestones' ? 'active' : ''}`}
          onClick={() => setActiveTab('milestones')}
        >
          <span className="tab-icon">🎯</span>
          {t('legacy.milestoneAccounts') || 'Mijlpaalrekeningen'}
        </button>
        <button 
          className={`legacy-tab ${activeTab === 'family' ? 'active' : ''}`}
          onClick={() => setActiveTab('family')}
        >
          <span className="tab-icon">👨‍👩‍👧‍👦</span>
          {t('legacy.familyAccounts') || 'Familie'}
        </button>
        <button 
          className={`legacy-tab ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <span className="tab-icon">📖</span>
          {t('legacy.timeline')}
        </button>
      </div>

      <div className="legacy-content-area">
        {activeTab === 'messages' && (
          <div className="messages-section">
            <div className="section-actions">
              <button className="record-btn" onClick={() => setShowRecordModal(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="3" fill="currentColor"/>
                </svg>
                {t('legacy.recordMessage')}
              </button>
            </div>

            <div className="messages-grid">
              {videoMessages.map(message => {
                const recipient = getRecipientInfo(message.recipientId);
                return (
                <div key={message.id} className="video-card">
                  <div className="video-thumbnail">
                    <span className="thumbnail-emoji">{message.thumbnail}</span>
                    <span className="video-duration">{message.duration}</span>
                    <button className="play-btn">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <polygon points="5,3 19,12 5,21"/>
                      </svg>
                    </button>
                  </div>
                  <div className="video-info">
                    <h3>{message.title}</h3>
                    <div className="video-recipient-details">
                      <div className="recipient-avatar">{recipient?.avatar || '👤'}</div>
                      <div className="recipient-info">
                        <p className="recipient-name">{recipient?.name || 'Onbekend'}</p>
                        <span className="recipient-relationship">{getRelationshipLabel(recipient?.relationship)}</span>
                      </div>
                    </div>
                    <div className="video-account-info">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                      <span className="account-number">{message.accountNumber}</span>
                    </div>
                    <div className="video-meta">
                      <span className="video-date">
                        {new Date(message.recordedAt).toLocaleDateString('nl-NL')}
                      </span>
                      <span className={`release-badge ${message.releaseCondition}`}>
                        {message.releaseCondition === 'upon_death' 
                          ? t('legacy.releasedUponDeath')
                          : message.releaseCondition === 'milestone'
                          ? `${milestoneTypes[message.milestone]?.icon} ${milestoneTypes[message.milestone]?.label}`
                          : `${t('legacy.scheduled')}: ${new Date(message.scheduledDate).toLocaleDateString('nl-NL')}`
                        }
                      </span>
                    </div>
                  </div>
                  <div className="video-actions">
                    <button className="video-action-btn" title={t('legacy.edit')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                      </svg>
                    </button>
                    <button className="video-action-btn" title={t('legacy.preview')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                    <button className="video-action-btn delete" title={t('legacy.delete')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6"/>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              )})}

              <button className="add-video-card" onClick={() => setShowRecordModal(true)}>
                <div className="add-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </div>
                <span>{t('legacy.addVideoMessage')}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'letters' && (
          <div className="letters-section">
            <div className="section-actions">
              <button className="write-btn" onClick={() => setShowLetterModal(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                </svg>
                {t('legacy.writeLetter')}
              </button>
              <button className="template-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
                {t('legacy.useTemplate')}
              </button>
            </div>

            <div className="letters-list">
              {letters.map(letter => (
                <div key={letter.id} className="letter-card">
                  <div className="letter-icon">✉️</div>
                  <div className="letter-content">
                    <h3>{letter.title}</h3>
                    <p className="letter-preview">{letter.preview}</p>
                    <div className="letter-meta">
                      <span className="letter-recipients">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                          <path d="M16 3.13a4 4 0 010 7.75"/>
                        </svg>
                        {letter.recipients.join(', ')}
                      </span>
                      <span className="letter-date">
                        {t('legacy.updated')}: {new Date(letter.updatedAt).toLocaleDateString('nl-NL')}
                      </span>
                    </div>
                  </div>
                  <div className="letter-badge">
                    <span className={`release-badge ${letter.releaseCondition}`}>
                      {letter.releaseCondition === 'upon_death' 
                        ? t('legacy.releasedUponDeath')
                        : t('legacy.scheduled')
                      }
                    </span>
                  </div>
                  <div className="letter-actions">
                    <button className="letter-action-btn">{t('legacy.edit')}</button>
                    <button className="letter-action-btn secondary">{t('legacy.preview')}</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="letter-templates">
              <h3>{t('legacy.templateSuggestions')}</h3>
              <div className="templates-grid">
                <button className="template-card">
                  <span className="template-icon">💌</span>
                  <span>{t('legacy.templateLoveLetter')}</span>
                </button>
                <button className="template-card">
                  <span className="template-icon">📝</span>
                  <span>{t('legacy.templateInstructions')}</span>
                </button>
                <button className="template-card">
                  <span className="template-icon">🙏</span>
                  <span>{t('legacy.templateGratitude')}</span>
                </button>
                <button className="template-card">
                  <span className="template-icon">🌟</span>
                  <span>{t('legacy.templateAdvice')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="photos-section">
            <div className="section-actions">
              <button className="create-album-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21,15 16,10 5,21"/>
                </svg>
                {t('legacy.createAlbum')}
              </button>
            </div>

            <div className="albums-grid">
              {photoAlbums.map(album => (
                <div key={album.id} className="album-card">
                  <div className="album-cover">
                    <span className="album-emoji">{album.coverEmoji}</span>
                    <span className="photo-count">{album.photoCount} {t('legacy.photos')}</span>
                  </div>
                  <div className="album-info">
                    <h3>{album.title}</h3>
                    <p>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      {album.recipient}
                    </p>
                  </div>
                </div>
              ))}

              <button className="add-album-card">
                <div className="add-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </div>
                <span>{t('legacy.addAlbum')}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'milestones' && (
          <div className="milestones-section">
            <div className="milestones-header">
              <h2>{t('legacy.milestoneAccountsTitle') || 'Mijlpaal Spaarrekeningen'}</h2>
              <p>{t('legacy.milestoneAccountsDescription') || 'Stel geld opzij voor belangrijke levensmomenten van uw dierbaren'}</p>
            </div>

            <div className="section-actions">
              <button className="create-milestone-btn" onClick={() => setShowMilestoneModal(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                {t('legacy.createMilestoneAccount') || 'Nieuwe Mijlpaalrekening'}
              </button>
            </div>

            <div className="milestone-accounts-summary">
              <div className="summary-card total">
                <span className="summary-icon">💰</span>
                <div className="summary-info">
                  <span className="summary-label">{t('legacy.totalReserved') || 'Totaal Gereserveerd'}</span>
                  <span className="summary-value">€ {milestoneAccounts.reduce((sum, acc) => sum + acc.balance, 0).toLocaleString('nl-NL')}</span>
                </div>
              </div>
              <div className="summary-card accounts">
                <span className="summary-icon">🎯</span>
                <div className="summary-info">
                  <span className="summary-label">{t('legacy.activeAccounts') || 'Actieve Rekeningen'}</span>
                  <span className="summary-value">{milestoneAccounts.filter(a => a.status === 'active').length}</span>
                </div>
              </div>
              <div className="summary-card beneficiaries">
                <span className="summary-icon">👨‍👩‍👧‍👦</span>
                <div className="summary-info">
                  <span className="summary-label">{t('legacy.beneficiaries') || 'Begunstigden'}</span>
                  <span className="summary-value">{[...new Set(milestoneAccounts.map(a => a.beneficiaryId))].length}</span>
                </div>
              </div>
            </div>

            <div className="milestone-accounts-grid">
              {milestoneAccounts.map(account => {
                const beneficiary = getRecipientInfo(account.beneficiaryId);
                const milestone = milestoneTypes[account.milestone];
                return (
                  <div key={account.id} className={`milestone-account-card ${account.status}`}>
                    <div className="milestone-icon-large">{milestone?.icon}</div>
                    <div className="milestone-account-info">
                      <h3>{account.accountName}</h3>
                      <div className="beneficiary-row">
                        <span className="beneficiary-avatar">{beneficiary?.avatar}</span>
                        <span className="beneficiary-name">{beneficiary?.name}</span>
                        <span className="beneficiary-relation">({getRelationshipLabel(beneficiary?.relationship)})</span>
                      </div>
                      <div className="account-number-row">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                          <line x1="1" y1="10" x2="23" y2="10"/>
                        </svg>
                        <span>{account.accountNumber}</span>
                      </div>
                      <div className="milestone-balance">
                        <span className="balance-label">{t('legacy.reservedAmount') || 'Gereserveerd'}</span>
                        <span className="balance-value">€ {account.balance.toLocaleString('nl-NL')}</span>
                      </div>
                      <div className="milestone-trigger">
                        <span className="trigger-label">{t('legacy.releaseTrigger') || 'Vrijkomt bij'}</span>
                        <span className="trigger-value">{milestone?.label}</span>
                        {account.milestoneDate && (
                          <span className="trigger-date">
                            ({t('legacy.expectedDate') || 'Verwacht'}: {new Date(account.milestoneDate).toLocaleDateString('nl-NL')})
                          </span>
                        )}
                      </div>
                      <p className="milestone-description">{account.description}</p>
                    </div>
                    <div className="milestone-actions">
                      <button className="milestone-action-btn">{t('legacy.addFunds') || 'Storten'}</button>
                      <button className="milestone-action-btn secondary">{t('legacy.edit')}</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="milestone-types-info">
              <h3>{t('legacy.availableMilestones') || 'Beschikbare Mijlpalen'}</h3>
              <div className="milestone-types-grid">
                {Object.entries(milestoneTypes).map(([key, value]) => (
                  <div key={key} className="milestone-type-card">
                    <span className="type-icon">{value.icon}</span>
                    <span className="type-label">{value.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="family-section">
            <div className="family-header">
              <h2>{t('legacy.familyAccountsTitle') || 'Familie & Dierbaren'}</h2>
              <p>{t('legacy.familyAccountsDescription') || 'Beheer de accounts van uw familieleden voor eenvoudig delen en nalatenschap'}</p>
            </div>

            <div className="section-actions">
              <button className="add-family-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <line x1="20" y1="8" x2="20" y2="14"/>
                  <line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
                {t('legacy.addFamilyMember') || 'Familielid Toevoegen'}
              </button>
            </div>

            <div className="family-accounts-grid">
              {familyAccounts.map(member => (
                <div key={member.id} className="family-member-card">
                  <div className="member-avatar-large">{member.avatar}</div>
                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <span className="member-relationship">{getRelationshipLabel(member.relationship)}</span>
                    {member.dateOfBirth && (
                      <span className="member-age">
                        {t('legacy.born') || 'Geboren'}: {new Date(member.dateOfBirth).toLocaleDateString('nl-NL')}
                      </span>
                    )}
                    {member.guardian && (
                      <span className="member-guardian">
                        {t('legacy.guardian') || 'Voogd'}: {member.guardian}
                      </span>
                    )}
                  </div>
                  <div className="member-account-details">
                    <div className="account-detail">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                      <span>{member.accountNumber}</span>
                    </div>
                    <div className="account-detail">
                      <span className="detail-label">{t('legacy.accountHolder') || 'Rekeninghouder'}:</span>
                      <span>{member.accountName}</span>
                    </div>
                    {member.email && (
                      <div className="account-detail">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        <span>{member.email}</span>
                      </div>
                    )}
                    {member.phone && (
                      <div className="account-detail">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                        </svg>
                        <span>{member.phone}</span>
                      </div>
                    )}
                  </div>
                  <div className="member-linked-items">
                    <span className="linked-label">{t('legacy.linkedItems') || 'Gekoppeld'}:</span>
                    <div className="linked-badges">
                      <span className="linked-badge">
                        🎬 {videoMessages.filter(v => v.recipientId === member.id).length} video's
                      </span>
                      <span className="linked-badge">
                        🎯 {milestoneAccounts.filter(m => m.beneficiaryId === member.id).length} mijlpaalrekeningen
                      </span>
                    </div>
                  </div>
                  <div className="member-actions">
                    <button className="member-action-btn">{t('legacy.sendMessage') || 'Bericht Sturen'}</button>
                    <button className="member-action-btn secondary">{t('legacy.edit')}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="timeline-section">
            <div className="timeline-header">
              <h2>{t('legacy.myLifeStory')}</h2>
              <p>{t('legacy.timelineDescription')}</p>
            </div>

            <div className="timeline-container">
              {memoryTimeline.map((event, index) => (
                <div key={index} className={`timeline-event ${event.type}`}>
                  <div className="event-year">{event.year}</div>
                  <div className="event-marker">
                    <div className="marker-dot"></div>
                    {index < memoryTimeline.length - 1 && <div className="marker-line"></div>}
                  </div>
                  <div className="event-content">
                    <h4>{event.title}</h4>
                    <button className="add-details-btn">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                      {t('legacy.addDetails')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button className="add-event-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {t('legacy.addMemory')}
            </button>
          </div>
        )}
      </div>

      {/* Record Video Modal */}
      {showRecordModal && (
        <div className="modal-overlay">
          <div className="record-modal">
            <div className="modal-header">
              <h2>{t('legacy.recordVideoMessage')}</h2>
              <button className="close-modal" onClick={() => setShowRecordModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-content">
              <div className="camera-preview">
                <div className="camera-placeholder">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M23 7l-7 5 7 5V7z"/>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                  </svg>
                  <p>{t('legacy.cameraPreview')}</p>
                </div>
              </div>
              <div className="record-controls">
                <input type="text" placeholder={t('legacy.messageTitle')} className="message-title-input" />
                
                <div className="recipient-selector">
                  <label>{t('legacy.selectRecipient') || 'Selecteer Ontvanger'}</label>
                  <select 
                    className="recipient-select"
                    value={selectedRecipient || ''}
                    onChange={(e) => setSelectedRecipient(Number(e.target.value))}
                  >
                    <option value="">{t('legacy.chooseRecipient') || 'Kies een ontvanger...'}</option>
                    {familyAccounts.map(member => (
                      <option key={member.id} value={member.id}>
                        {member.avatar} {member.name} ({getRelationshipLabel(member.relationship)})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedRecipient && (
                  <div className="selected-recipient-details">
                    {(() => {
                      const member = getRecipientInfo(selectedRecipient);
                      return member ? (
                        <>
                          <div className="recipient-preview">
                            <span className="preview-avatar">{member.avatar}</span>
                            <div className="preview-info">
                              <span className="preview-name">{member.name}</span>
                              <span className="preview-relation">{getRelationshipLabel(member.relationship)}</span>
                            </div>
                          </div>
                          <div className="recipient-account-preview">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                              <line x1="1" y1="10" x2="23" y2="10"/>
                            </svg>
                            <span>{member.accountNumber}</span>
                          </div>
                        </>
                      ) : null;
                    })()}
                  </div>
                )}

                <select className="release-select">
                  <option value="upon_death">{t('legacy.releaseUponDeath')}</option>
                  <option value="scheduled">{t('legacy.releaseScheduled')}</option>
                  <option value="milestone">{t('legacy.releaseMilestone') || 'Bij mijlpaal'}</option>
                </select>
                
                <button className="start-record-btn">
                  <div className="record-dot"></div>
                  {t('legacy.startRecording')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Milestone Account Modal */}
      {showMilestoneModal && (
        <div className="modal-overlay">
          <div className="milestone-modal">
            <div className="modal-header">
              <h2>{t('legacy.createMilestoneAccountTitle') || 'Nieuwe Mijlpaalrekening Openen'}</h2>
              <button className="close-modal" onClick={() => setShowMilestoneModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-content">
              <div className="milestone-form">
                <div className="form-group">
                  <label>{t('legacy.beneficiary') || 'Begunstigde'}</label>
                  <select className="form-select">
                    <option value="">{t('legacy.selectBeneficiary') || 'Selecteer begunstigde...'}</option>
                    {familyAccounts.map(member => (
                      <option key={member.id} value={member.id}>
                        {member.avatar} {member.name} ({getRelationshipLabel(member.relationship)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('legacy.accountName') || 'Rekeningnaam'}</label>
                  <input type="text" placeholder="bijv. Studierekening Thomas" className="form-input" />
                </div>

                <div className="form-group">
                  <label>{t('legacy.initialDeposit') || 'Eerste Storting'}</label>
                  <div className="amount-input">
                    <span className="currency-symbol">€</span>
                    <input type="number" placeholder="0.00" className="form-input" min="0" step="0.01" />
                  </div>
                </div>

                <div className="form-group">
                  <label>{t('legacy.milestoneType') || 'Mijlpaal Type'}</label>
                  <select className="form-select">
                    {Object.entries(milestoneTypes).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.icon} {value.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('legacy.expectedDate') || 'Verwachte Datum'} ({t('legacy.optional') || 'optioneel'})</label>
                  <input type="date" className="form-input" />
                </div>

                <div className="form-group">
                  <label>{t('legacy.description') || 'Beschrijving'}</label>
                  <textarea 
                    className="form-textarea" 
                    placeholder={t('legacy.milestoneDescriptionPlaceholder') || 'Beschrijf het doel van deze rekening...'}
                    rows="3"
                  />
                </div>

                <div className="milestone-info-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                  </svg>
                  <div>
                    <strong>{t('legacy.howItWorks') || 'Hoe werkt het?'}</strong>
                    <p>{t('legacy.milestoneExplanation') || 'Het geld blijft gereserveerd totdat de begunstigde de geselecteerde mijlpaal bereikt. U kunt op elk moment extra storten. Bij het bereiken van de mijlpaal wordt het bedrag automatisch overgeboekt naar de rekening van de begunstigde.'}</p>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="cancel-btn" onClick={() => setShowMilestoneModal(false)}>
                    {t('legacy.cancel') || 'Annuleren'}
                  </button>
                  <button className="create-btn">
                    {t('legacy.createAccount') || 'Rekening Openen'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegacyContent;
