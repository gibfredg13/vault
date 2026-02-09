import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './EmailIntegration.css';

const EmailIntegration = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('inbox');

  // Vault email address
  const vaultEmail = 'vault-jdoe-7x9k@ing-vault.nl';

  // Scheduled deliveries
  const [scheduledDeliveries, setScheduledDeliveries] = useState([
    {
      id: 1,
      document: 'Will & Testament',
      recipients: ['partner@email.com', 'lawyer@firm.nl'],
      trigger: 'death',
      triggerLabel: t('email.triggerDeath'),
      status: 'active',
    },
    {
      id: 2,
      document: 'Letter to Children',
      recipients: ['child1@email.com', 'child2@email.com'],
      trigger: 'death',
      triggerLabel: t('email.triggerDeath'),
      status: 'active',
    },
    {
      id: 3,
      document: 'Insurance Overview',
      recipients: ['partner@email.com'],
      trigger: 'date',
      triggerLabel: '2026-02-01',
      status: 'scheduled',
    },
  ]);

  // Forwarding rules
  const [forwardingRules, setForwardingRules] = useState([
    {
      id: 1,
      name: t('email.insurancePolicies'),
      from: '*@insurance.nl',
      folder: t('email.folderInsurance'),
      autoImport: true,
    },
    {
      id: 2,
      name: t('email.bankDocuments'),
      from: '*@ing.nl',
      folder: t('email.folderFinancial'),
      autoImport: true,
    },
  ]);

  // Recent inbox items
  const inboxItems = [
    {
      id: 1,
      from: 'noreply@insurance.nl',
      subject: t('email.policyStatement'),
      date: '2026-01-23',
      hasAttachment: true,
      imported: true,
    },
    {
      id: 2,
      from: 'documents@ing.nl',
      subject: t('email.mortgageStatement'),
      date: '2026-01-20',
      hasAttachment: true,
      imported: false,
    },
    {
      id: 3,
      from: 'notaris@vanderberg.nl',
      subject: t('email.draftWill'),
      date: '2026-01-15',
      hasAttachment: true,
      imported: true,
    },
  ];

  const [showNewRuleModal, setShowNewRuleModal] = useState(false);
  const [showNewDeliveryModal, setShowNewDeliveryModal] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="email-integration-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="email-integration-modal">
        <div className="email-header">
          <div className="email-header-content">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <div>
              <h2>{t('email.title')}</h2>
              <p>{t('email.subtitle')}</p>
            </div>
          </div>
          <button className="close-email-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Vault Email Address */}
        <div className="vault-email-section">
          <div className="vault-email-info">
            <span className="vault-email-label">
              {t('email.vaultEmail')}
            </span>
            <div className="vault-email-address">
              <span>{vaultEmail}</span>
              <button className="copy-email-btn" onClick={() => navigator.clipboard.writeText(vaultEmail)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
              </button>
            </div>
          </div>
          <p className="vault-email-tip">
            {t('email.vaultEmailTip')}
          </p>
        </div>

        <div className="email-tabs">
          <button 
            className={`email-tab ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            📥 {t('email.inbox')}
          </button>
          <button 
            className={`email-tab ${activeTab === 'scheduled' ? 'active' : ''}`}
            onClick={() => setActiveTab('scheduled')}
          >
            📅 {t('email.scheduledDeliveries')}
          </button>
          <button 
            className={`email-tab ${activeTab === 'rules' ? 'active' : ''}`}
            onClick={() => setActiveTab('rules')}
          >
            ⚙️ {t('email.rules')}
          </button>
        </div>

        <div className="email-content">
          {activeTab === 'inbox' && (
            <div className="inbox-section">
              <div className="inbox-header">
                <h3>{t('email.recentEmails')}</h3>
                <button className="refresh-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23,4 23,10 17,10"/>
                    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                  </svg>
                  {t('email.refresh')}
                </button>
              </div>

              <div className="inbox-list">
                {inboxItems.map(item => (
                  <div key={item.id} className="inbox-item">
                    <div className="inbox-icon">
                      {item.hasAttachment ? '📎' : '✉️'}
                    </div>
                    <div className="inbox-content">
                      <span className="inbox-from">{item.from}</span>
                      <span className="inbox-subject">{item.subject}</span>
                      <span className="inbox-date">{item.date}</span>
                    </div>
                    <div className="inbox-actions">
                      {item.imported ? (
                        <span className="imported-badge">
                          ✓ {t('email.imported')}
                        </span>
                      ) : (
                        <button className="import-btn">
                          {t('common.import')}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="inbox-stats">
                <div className="stat">
                  <span className="stat-value">47</span>
                  <span className="stat-label">{t('email.totalReceived')}</span>
                </div>
                <div className="stat">
                  <span className="stat-value">42</span>
                  <span className="stat-label">{t('email.imported')}</span>
                </div>
                <div className="stat">
                  <span className="stat-value">5</span>
                  <span className="stat-label">{t('email.pendingImport')}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scheduled' && (
            <div className="scheduled-section">
              <div className="scheduled-header">
                <h3>{t('email.scheduledDocDeliveries')}</h3>
                <button className="add-delivery-btn" onClick={() => setShowNewDeliveryModal(true)}>
                  + {t('email.newDelivery')}
                </button>
              </div>

              <div className="info-banner">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <p>
                  {t('email.scheduledInfo')}
                </p>
              </div>

              <div className="deliveries-list">
                {scheduledDeliveries.map(delivery => (
                  <div key={delivery.id} className="delivery-card">
                    <div className="delivery-icon">
                      {delivery.trigger === 'death' ? '💌' : '📅'}
                    </div>
                    <div className="delivery-info">
                      <h4>{delivery.document}</h4>
                      <div className="delivery-recipients">
                        <span className="recipient-icon">👥</span>
                        {delivery.recipients.map((r, i) => (
                          <span key={i} className="recipient">{r}</span>
                        ))}
                      </div>
                      <div className="delivery-trigger">
                        <span className={`trigger-badge ${delivery.trigger}`}>
                          {delivery.trigger === 'death' ? '⏰' : '📅'} {delivery.triggerLabel}
                        </span>
                      </div>
                    </div>
                    <div className="delivery-actions">
                      <span className={`status-badge ${delivery.status}`}>
                        {delivery.status === 'active' 
                          ? t('email.active')
                          : t('email.scheduled')}
                      </span>
                      <button className="edit-delivery-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="rules-section">
              <div className="rules-header">
                <h3>{t('email.forwardingRules')}</h3>
                <button className="add-rule-btn" onClick={() => setShowNewRuleModal(true)}>
                  + {t('email.newRule')}
                </button>
              </div>

              <div className="rules-list">
                {forwardingRules.map(rule => (
                  <div key={rule.id} className="rule-card">
                    <div className="rule-icon">📧</div>
                    <div className="rule-info">
                      <h4>{rule.name}</h4>
                      <div className="rule-details">
                        <span className="rule-from">
                          {t('email.from')}: <code>{rule.from}</code>
                        </span>
                        <span className="rule-folder">
                          → 📁 {rule.folder}
                        </span>
                      </div>
                    </div>
                    <div className="rule-actions">
                      <label className="auto-import-toggle">
                        <input type="checkbox" checked={rule.autoImport} readOnly />
                        <span>{t('email.autoImport')}</span>
                      </label>
                      <button className="delete-rule-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3,6 5,6 21,6"/>
                          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rules-tip">
                <span className="tip-icon">💡</span>
                <p>
                  {t('email.rulesTip')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* New Rule Modal */}
        {showNewRuleModal && (
          <div className="modal-overlay" onClick={() => setShowNewRuleModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3>{t('email.newForwardingRule')}</h3>
              <form className="rule-form">
                <div className="form-group">
                  <label>{t('email.ruleName')}</label>
                  <input type="text" placeholder={t('email.ruleNamePlaceholder')} />
                </div>
                <div className="form-group">
                  <label>{t('email.fromAddress')}</label>
                  <input type="text" placeholder="*@example.com" />
                </div>
                <div className="form-group">
                  <label>{t('email.saveToFolder')}</label>
                  <select>
                    <option>{t('email.folderFinancial')}</option>
                    <option>{t('email.folderInsurance')}</option>
                    <option>{t('email.folderLegal')}</option>
                    <option>{t('email.folderPersonal')}</option>
                  </select>
                </div>
                <div className="form-group checkbox">
                  <label>
                    <input type="checkbox" defaultChecked />
                    {t('email.autoImportVault')}
                  </label>
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowNewRuleModal(false)}>
                    {t('common.cancel')}
                  </button>
                  <button type="submit" className="save-btn">
                    {t('common.save')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* New Delivery Modal */}
        {showNewDeliveryModal && (
          <div className="modal-overlay" onClick={() => setShowNewDeliveryModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3>{t('email.newScheduledDelivery')}</h3>
              <form className="delivery-form">
                <div className="form-group">
                  <label>{t('email.document')}</label>
                  <select>
                    <option>Will & Testament</option>
                    <option>Life Insurance</option>
                    <option>Letter to Children</option>
                    <option>Bank Account Overview</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>{t('email.recipients')}</label>
                  <input type="text" placeholder={t('email.recipientsPlaceholder')} />
                </div>
                <div className="form-group">
                  <label>{t('email.trigger')}</label>
                  <select>
                    <option value="death">{t('email.triggerDeath')}</option>
                    <option value="date">{t('email.triggerDate')}</option>
                    <option value="inactivity">{t('email.triggerInactivity')}</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowNewDeliveryModal(false)}>
                    {t('common.cancel')}
                  </button>
                  <button type="submit" className="save-btn">
                    {t('common.save')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailIntegration;
