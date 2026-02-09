import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useVault } from '../context/VaultContext';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumb from '../components/shared/Breadcrumb';
import './SuccessionPlanning.css';

const SuccessionPlanning = () => {
  const { succession, updateSuccession, getOverallProgress } = useVault();
  const { t } = useLanguage();
  const progress = getOverallProgress();

  const [formData, setFormData] = useState({
    primaryBeneficiary: succession.primaryBeneficiary || {
      name: '',
      relationship: '',
      email: '',
      phone: '',
      address: '',
    },
    secondaryBeneficiary: succession.secondaryBeneficiary || {
      name: '',
      relationship: '',
      email: '',
      phone: '',
      address: '',
    },
    executor: succession.executor || {
      name: '',
      relationship: '',
      email: '',
      phone: '',
      address: '',
    },
    accessInstructions: succession.accessInstructions || '',
    emergencyContacts: succession.emergencyContacts || [],
    notificationPreferences: succession.notificationPreferences || {
      notifyOnAccess: true,
      requireConfirmation: true,
      waitingPeriod: '30',
    },
  });

  const [showConfirm, setShowConfirm] = useState(false);
  const [activeSection, setActiveSection] = useState('primary');

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object' && !Array.isArray(prev[section])
        ? { ...prev[section], [field]: value }
        : value,
    }));
  };

  const handleSave = () => {
    updateSuccession(formData);
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 3000);
  };

  return (
    <div className="succession-page">
      <Breadcrumb 
        items={[
          { label: t('nav.dashboard'), path: '/dashboard' },
          { label: t('succession.title') }
        ]} 
      />

      <div className="succession-header">
        <div className="succession-header-content">
          <div className="succession-icon">👥</div>
          <div>
            <h1>{t('succession.title')}</h1>
            <p>
              {t('succession.description')} {' '}
              Your beneficiaries will be able to access your stored information securely.
            </p>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="save-confirmation">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          {t('succession.savedSuccess')}
        </div>
      )}

      <div className="succession-content">
        <div className="succession-main">
          {/* Progress Overview */}
          <div className="vault-status-card">
            <div className="vault-status-header">
              <h3>{t('succession.vaultStatus')}</h3>
              <span className="status-badge">
                {progress.percentage}{t('succession.percentComplete')}
              </span>
            </div>
            <div className="vault-status-content">
              <div className="status-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${progress.percentage}%` }}
                  ></div>
                </div>
                <span>{progress.completed} / {progress.total} {t('succession.itemsDocumented')}</span>
              </div>
              <p className="status-message">
                {progress.percentage < 25 && t('succession.statusStart')}
                {progress.percentage >= 25 && progress.percentage < 50 && t('succession.statusQuarter')}
                {progress.percentage >= 50 && progress.percentage < 75 && t('succession.statusHalf')}
                {progress.percentage >= 75 && progress.percentage < 100 && t('succession.statusAlmost')}
                {progress.percentage === 100 && t('succession.statusComplete')}
              </p>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="section-tabs">
            <button 
              className={`section-tab ${activeSection === 'primary' ? 'active' : ''}`}
              onClick={() => setActiveSection('primary')}
            >
              <span className="tab-number">1</span>
              {t('succession.primaryBeneficiary')}
            </button>
            <button 
              className={`section-tab ${activeSection === 'secondary' ? 'active' : ''}`}
              onClick={() => setActiveSection('secondary')}
            >
              <span className="tab-number">2</span>
              {t('succession.secondaryBeneficiary')}
            </button>
            <button 
              className={`section-tab ${activeSection === 'executor' ? 'active' : ''}`}
              onClick={() => setActiveSection('executor')}
            >
              <span className="tab-number">3</span>
              {t('succession.executor')}
            </button>
            <button 
              className={`section-tab ${activeSection === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveSection('settings')}
            >
              <span className="tab-number">4</span>
              {t('succession.accessSettings')}
            </button>
          </div>

          {/* Primary Beneficiary Section */}
          {activeSection === 'primary' && (
            <div className="succession-section animate-fadeIn">
              <div className="section-header">
                <h2>{t('succession.primaryBeneficiary')}</h2>
                <p>{t('succession.primaryDesc')}</p>
              </div>
              <div className="beneficiary-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">{t('succession.fullLegalName')} <span className="required">*</span></label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.primaryBeneficiary.name}
                      onChange={(e) => handleInputChange('primaryBeneficiary', 'name', e.target.value)}
                      placeholder={t('succession.fullLegalName')}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.relationship')} <span className="required">*</span></label>
                    <select
                      className="form-select"
                      value={formData.primaryBeneficiary.relationship}
                      onChange={(e) => handleInputChange('primaryBeneficiary', 'relationship', e.target.value)}
                    >
                      <option value="">{t('succession.selectRelationship')}</option>
                      <option value="spouse">{t('succession.spouse')}</option>
                      <option value="child">{t('succession.child')}</option>
                      <option value="parent">{t('succession.parent')}</option>
                      <option value="sibling">{t('succession.sibling')}</option>
                      <option value="friend">{t('succession.friend')}</option>
                      <option value="attorney">{t('succession.attorney')}</option>
                      <option value="other">{t('succession.other')}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.emailAddress')} <span className="required">*</span></label>
                    <input
                      type="email"
                      className="form-input"
                      value={formData.primaryBeneficiary.email}
                      onChange={(e) => handleInputChange('primaryBeneficiary', 'email', e.target.value)}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.phoneNumber')}</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.primaryBeneficiary.phone}
                      onChange={(e) => handleInputChange('primaryBeneficiary', 'phone', e.target.value)}
                      placeholder="+31 6 12345678"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">{t('succession.mailingAddress')}</label>
                    <textarea
                      className="form-textarea"
                      value={formData.primaryBeneficiary.address}
                      onChange={(e) => handleInputChange('primaryBeneficiary', 'address', e.target.value)}
                      placeholder={t('succession.mailingAddress')}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Beneficiary Section */}
          {activeSection === 'secondary' && (
            <div className="succession-section animate-fadeIn">
              <div className="section-header">
                <h2>{t('succession.secondaryBeneficiary')}</h2>
                <p>{t('succession.secondaryDesc')}</p>
              </div>
              <div className="beneficiary-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">{t('succession.fullLegalName')}</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.secondaryBeneficiary.name}
                      onChange={(e) => handleInputChange('secondaryBeneficiary', 'name', e.target.value)}
                      placeholder={t('succession.fullLegalName')}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.relationship')}</label>
                    <select
                      className="form-select"
                      value={formData.secondaryBeneficiary.relationship}
                      onChange={(e) => handleInputChange('secondaryBeneficiary', 'relationship', e.target.value)}
                    >
                      <option value="">{t('succession.selectRelationship')}</option>
                      <option value="spouse">{t('succession.spouse')}</option>
                      <option value="child">{t('succession.child')}</option>
                      <option value="parent">{t('succession.parent')}</option>
                      <option value="sibling">{t('succession.sibling')}</option>
                      <option value="friend">{t('succession.friend')}</option>
                      <option value="attorney">{t('succession.attorney')}</option>
                      <option value="other">{t('succession.other')}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.emailAddress')}</label>
                    <input
                      type="email"
                      className="form-input"
                      value={formData.secondaryBeneficiary.email}
                      onChange={(e) => handleInputChange('secondaryBeneficiary', 'email', e.target.value)}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.phoneNumber')}</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.secondaryBeneficiary.phone}
                      onChange={(e) => handleInputChange('secondaryBeneficiary', 'phone', e.target.value)}
                      placeholder="+31 6 12345678"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">{t('succession.mailingAddress')}</label>
                    <textarea
                      className="form-textarea"
                      value={formData.secondaryBeneficiary.address}
                      onChange={(e) => handleInputChange('secondaryBeneficiary', 'address', e.target.value)}
                      placeholder={t('succession.mailingAddress')}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Executor Section */}
          {activeSection === 'executor' && (
            <div className="succession-section animate-fadeIn">
              <div className="section-header">
                <h2>{t('succession.executor')}</h2>
                <p>{t('succession.executorDesc')}</p>
              </div>
              <div className="beneficiary-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">{t('succession.fullLegalName')}</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.executor.name}
                      onChange={(e) => handleInputChange('executor', 'name', e.target.value)}
                      placeholder={t('succession.fullLegalName')}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.relationship')}</label>
                    <select
                      className="form-select"
                      value={formData.executor.relationship}
                      onChange={(e) => handleInputChange('executor', 'relationship', e.target.value)}
                    >
                      <option value="">{t('succession.selectRelationship')}</option>
                      <option value="executor">{t('succession.executor')}</option>
                      <option value="attorney">{t('succession.attorney')}</option>
                      <option value="trustee">Trustee</option>
                      <option value="accountant">Accountant</option>
                      <option value="other">{t('succession.other')}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.emailAddress')}</label>
                    <input
                      type="email"
                      className="form-input"
                      value={formData.executor.email}
                      onChange={(e) => handleInputChange('executor', 'email', e.target.value)}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('succession.phoneNumber')}</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.executor.phone}
                      onChange={(e) => handleInputChange('executor', 'phone', e.target.value)}
                      placeholder="+31 6 12345678"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">{t('succession.mailingAddress')}</label>
                    <textarea
                      className="form-textarea"
                      value={formData.executor.address}
                      onChange={(e) => handleInputChange('executor', 'address', e.target.value)}
                      placeholder={t('succession.mailingAddress')}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Access Settings Section */}
          {activeSection === 'settings' && (
            <div className="succession-section animate-fadeIn">
              <div className="section-header">
                <h2>{t('succession.accessSettings')}</h2>
                <p>{t('succession.description')}</p>
              </div>
              <div className="settings-form">
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Notify on Access Attempt</h4>
                    <p>Receive notifications when someone attempts to access your vault.</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.notificationPreferences.notifyOnAccess}
                      onChange={(e) => handleInputChange('notificationPreferences', 'notifyOnAccess', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Require Confirmation</h4>
                    <p>Require verification before granting access to beneficiaries.</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.notificationPreferences.requireConfirmation}
                      onChange={(e) => handleInputChange('notificationPreferences', 'requireConfirmation', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Waiting Period</h4>
                    <p>Time before beneficiaries can access after initiating the process.</p>
                  </div>
                  <select
                    className="form-select setting-select"
                    value={formData.notificationPreferences.waitingPeriod}
                    onChange={(e) => handleInputChange('notificationPreferences', 'waitingPeriod', e.target.value)}
                  >
                    <option value="0">Immediate</option>
                    <option value="7">7 days</option>
                    <option value="14">14 days</option>
                    <option value="30">30 days</option>
                    <option value="60">60 days</option>
                    <option value="90">90 days</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label className="form-label">Special Access Instructions</label>
                  <textarea
                    className="form-textarea"
                    value={formData.accessInstructions}
                    onChange={(e) => handleInputChange('accessInstructions', null, e.target.value)}
                    placeholder="Any special instructions for your beneficiaries when accessing your vault..."
                    rows="4"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="succession-actions">
            <button className="btn btn-primary btn-lg" onClick={handleSave}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                <polyline points="17,21 17,13 7,13 7,21"/>
                <polyline points="7,3 7,8 15,8"/>
              </svg>
              Save Succession Settings
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="succession-sidebar">
          <div className="sidebar-card info-card">
            <div className="sidebar-icon">ℹ️</div>
            <h4>How Succession Works</h4>
            <ol className="process-list">
              <li>You designate beneficiaries</li>
              <li>When needed, they request access</li>
              <li>ING verifies the request</li>
              <li>After waiting period, access is granted</li>
              <li>Beneficiaries receive vault contents</li>
            </ol>
          </div>

          <div className="sidebar-card security-card">
            <div className="sidebar-icon">🔐</div>
            <h4>Security Measures</h4>
            <ul className="security-list">
              <li>Multi-factor verification</li>
              <li>Identity verification required</li>
              <li>Configurable waiting periods</li>
              <li>Audit trail of all access</li>
            </ul>
          </div>

          <div className="sidebar-card help-card">
            <div className="sidebar-icon">💬</div>
            <h4>Need Assistance?</h4>
            <p>Our team can help you set up succession planning that fits your needs.</p>
            <button className="btn btn-outline btn-sm">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessionPlanning;
