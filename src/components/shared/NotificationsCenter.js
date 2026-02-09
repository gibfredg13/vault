import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './NotificationsCenter.css';

const NotificationsCenter = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const locale = language === 'nl' ? 'nl-NL' : 'en-GB';
  
  const notifications = [
    {
      id: 1,
      type: 'expiry',
      icon: '🛂',
      titleKey: 'notifications.items.passportExpiry.title',
      messageKey: 'notifications.items.passportExpiry.message',
      date: '2026-01-24',
      priority: 'high',
      actionLabelKey: 'notifications.viewDocument',
      actionLink: '/legal-documents/passport',
    },
    {
      id: 2,
      type: 'review',
      icon: '📋',
      titleKey: 'notifications.items.annualReview.title',
      messageKey: 'notifications.items.annualReview.message',
      date: '2026-01-15',
      priority: 'medium',
      actionLabelKey: 'notifications.startReview',
      actionLink: '/dashboard',
    },
    {
      id: 3,
      type: 'life-event',
      icon: '💍',
      titleKey: 'notifications.items.lifeEvent.title',
      messageKey: 'notifications.items.lifeEvent.message',
      date: '2026-01-10',
      priority: 'medium',
      actionLabelKey: 'notifications.updateDocuments',
      actionLink: '/legal-documents/will',
    },
    {
      id: 4,
      type: 'beneficiary',
      icon: '👥',
      titleKey: 'notifications.items.beneficiaryVerify.title',
      messageKey: 'notifications.items.beneficiaryVerify.message',
      date: '2026-01-05',
      priority: 'low',
      actionLabelKey: 'notifications.verifyContacts',
      actionLink: '/succession',
    },
    {
      id: 5,
      type: 'security',
      icon: '🔐',
      titleKey: 'notifications.items.securityUpdate.title',
      messageKey: 'notifications.items.securityUpdate.message',
      date: '2026-01-02',
      priority: 'medium',
      actionLabelKey: 'notifications.viewPasswords',
      actionLink: '/digital-assets/passwords',
    },
    {
      id: 6,
      type: 'expiry',
      icon: '🛡️',
      titleKey: 'notifications.items.insuranceExpiry.title',
      messageKey: 'notifications.items.insuranceExpiry.message',
      date: '2025-12-28',
      priority: 'high',
      actionLabelKey: 'notifications.viewPolicy',
      actionLink: '/financial-documents/lifeInsurance',
    },
  ];

  const upcomingReminders = [
    {
      id: 1,
      type: 'scheduled',
      icon: '📅',
      titleKey: 'notifications.reminders.willReview',
      scheduledFor: '2026-06-15',
      repeatKey: 'notifications.yearly',
    },
    {
      id: 2,
      type: 'scheduled',
      icon: '🔑',
      titleKey: 'notifications.reminders.passwordRenewal',
      scheduledFor: '2026-04-01',
      repeatKey: 'notifications.quarterly',
    },
    {
      id: 3,
      type: 'scheduled',
      icon: '📞',
      titleKey: 'notifications.reminders.beneficiaryCheck',
      scheduledFor: '2026-07-01',
      repeatKey: 'notifications.yearly',
    },
  ];

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === activeTab);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#22C55E';
      default: return '#6B7280';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="notifications-overlay">
      <div className="notifications-panel">
        <div className="notifications-header">
          <div className="notifications-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            <h2>{t('notifications.title')}</h2>
            <span className="notification-count">{notifications.length}</span>
          </div>
          <button className="close-notifications" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="notification-tabs">
          <button 
            className={`notif-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            {t('notifications.all')}
          </button>
          <button 
            className={`notif-tab ${activeTab === 'expiry' ? 'active' : ''}`}
            onClick={() => setActiveTab('expiry')}
          >
            {t('notifications.expiring')}
          </button>
          <button 
            className={`notif-tab ${activeTab === 'review' ? 'active' : ''}`}
            onClick={() => setActiveTab('review')}
          >
            {t('notifications.reviews')}
          </button>
          <button 
            className={`notif-tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            {t('notifications.security')}
          </button>
        </div>

        <div className="notifications-content">
          <div className="notifications-section">
            <h3>{t('notifications.recent')}</h3>
            <div className="notifications-list">
              {filteredNotifications.map(notif => (
                <div key={notif.id} className="notification-card">
                  <div 
                    className="notif-priority-indicator"
                    style={{ background: getPriorityColor(notif.priority) }}
                  />
                  <div className="notif-icon">{notif.icon}</div>
                  <div className="notif-content">
                    <h4>{t(notif.titleKey)}</h4>
                    <p>{t(notif.messageKey)}</p>
                    <div className="notif-footer">
                      <span className="notif-date">
                        {new Date(notif.date).toLocaleDateString(locale, {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                      <button className="notif-action">{t(notif.actionLabelKey)}</button>
                    </div>
                  </div>
                  <button className="notif-dismiss" title={t('notifications.dismiss')}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="notifications-section reminders-section">
            <h3>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              {t('notifications.upcomingReminders')}
            </h3>
            <div className="reminders-list">
              {upcomingReminders.map(reminder => (
                <div key={reminder.id} className="reminder-card">
                  <div className="reminder-icon">{reminder.icon}</div>
                  <div className="reminder-content">
                    <h4>{t(reminder.titleKey)}</h4>
                    <p>
                      {new Date(reminder.scheduledFor).toLocaleDateString(locale, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                      <span className="reminder-repeat">• {t(reminder.repeatKey)}</span>
                    </p>
                  </div>
                  <button className="reminder-edit">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button className="add-reminder-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {t('notifications.addReminder')}
            </button>
          </div>

          <div className="notifications-section settings-section">
            <h3>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
              </svg>
              {t('notifications.preferences')}
            </h3>
            <div className="notification-preferences">
              <label className="pref-toggle">
                <span>{t('notifications.emailAlerts')}</span>
                <input type="checkbox" defaultChecked />
                <span className="toggle-switch"></span>
              </label>
              <label className="pref-toggle">
                <span>{t('notifications.pushNotifications')}</span>
                <input type="checkbox" defaultChecked />
                <span className="toggle-switch"></span>
              </label>
              <label className="pref-toggle">
                <span>{t('notifications.smsAlerts')}</span>
                <input type="checkbox" />
                <span className="toggle-switch"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsCenter;
