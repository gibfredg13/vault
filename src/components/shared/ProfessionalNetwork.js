import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './ProfessionalNetwork.css';

const ProfessionalNetwork = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('directory');
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Professional directory data
  const professionals = [
    {
      id: 1,
      name: 'Mr. J.H. van der Berg',
      type: 'notary',
      typeLabel: t('professional.notary'),
      firm: 'Van der Berg & Partners Notarissen',
      location: 'Amsterdam',
      rating: 4.9,
      reviews: 127,
      specialties: language === 'nl' 
        ? ['Testament', 'Erfrecht', 'Schenkingen'] 
        : ['Wills', 'Inheritance Law', 'Donations'],
      ingPartner: true,
      available: true,
      photo: '👨‍⚖️',
    },
    {
      id: 2,
      name: 'Mr. A.M. Jansen',
      type: 'lawyer',
      typeLabel: t('professional.lawyer'),
      firm: 'Jansen Legal Estate Planning',
      location: 'Utrecht',
      rating: 4.8,
      reviews: 89,
      specialties: language === 'nl' 
        ? ['Vermogensrecht', 'Estate Planning', 'Belastingrecht'] 
        : ['Property Law', 'Estate Planning', 'Tax Law'],
      ingPartner: true,
      available: true,
      photo: '👩‍⚖️',
    },
    {
      id: 3,
      name: 'R. de Groot CFP®',
      type: 'advisor',
      typeLabel: t('professional.financialAdvisor'),
      firm: 'ING Private Banking',
      location: 'Rotterdam',
      rating: 4.7,
      reviews: 156,
      specialties: language === 'nl' 
        ? ['Pensioenplanning', 'Beleggingen', 'Nalatenschap'] 
        : ['Retirement Planning', 'Investments', 'Estate'],
      ingPartner: true,
      available: false,
      photo: '👨‍💼',
    },
    {
      id: 4,
      name: 'Mr. S. Bakker',
      type: 'notary',
      typeLabel: t('professional.notary'),
      firm: 'Bakker Notariaat',
      location: 'Den Haag',
      rating: 4.6,
      reviews: 72,
      specialties: language === 'nl' 
        ? ['Huwelijkse voorwaarden', 'Testament', 'Ondernemingsrecht'] 
        : ['Prenuptial Agreements', 'Wills', 'Business Law'],
      ingPartner: false,
      available: true,
      photo: '👩‍⚖️',
    },
  ];

  // Services
  const services = [
    {
      id: 'review',
      icon: '📋',
      title: t('professional.documentReview'),
      description: language === 'nl' 
        ? 'Laat uw documenten nakijken door een professional' 
        : 'Have your documents reviewed by a professional',
      price: '€ 75',
      duration: t('professional.businessDays'),
    },
    {
      id: 'notarize',
      icon: '✍️',
      title: t('professional.digitalNotarization'),
      description: t('professional.notarizationDesc'),
      price: t('professional.from') + ' € 150',
      duration: t('professional.businessDays'),
    },
    {
      id: 'consult',
      icon: '💬',
      title: t('professional.videoConsultation'),
      description: t('professional.consultationDesc'),
      price: '€ 95',
      duration: t('professional.minutes'),
    },
    {
      id: 'estate',
      icon: '📊',
      title: t('professional.fullEstateReview'),
      description: t('professional.estateReviewDesc'),
      price: t('professional.from') + ' € 350',
      duration: t('professional.weeks'),
    },
  ];

  // Pending requests
  const pendingRequests = [
    {
      id: 1,
      service: t('professional.documentReview'),
      professional: 'Mr. J.H. van der Berg',
      document: 'Will & Testament',
      status: 'in-progress',
      statusLabel: t('professional.inProgress'),
      submitted: '2026-01-22',
      estimated: '2026-01-25',
    },
  ];

  const filterTypes = [
    { value: 'all', label: t('professional.all') },
    { value: 'notary', label: t('professional.notary') },
    { value: 'lawyer', label: t('professional.lawyer') },
    { value: 'advisor', label: t('professional.advisor') },
  ];

  const [filterType, setFilterType] = useState('all');

  const filteredProfessionals = filterType === 'all' 
    ? professionals 
    : professionals.filter(p => p.type === filterType);

  if (!isOpen) return null;

  return (
    <div className="professional-network-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="professional-network-modal">
        <div className="pn-header">
          <div className="pn-header-content">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87"/>
              <path d="M16 3.13a4 4 0 010 7.75"/>
            </svg>
            <div>
              <h2>{t('professional.title')}</h2>
              <p>{t('professional.subtitle')}</p>
            </div>
          </div>
          <button className="close-pn-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="pn-tabs">
          <button 
            className={`pn-tab ${activeTab === 'directory' ? 'active' : ''}`}
            onClick={() => setActiveTab('directory')}
          >
            👥 {t('professional.directory')}
          </button>
          <button 
            className={`pn-tab ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            📋 {t('professional.services')}
          </button>
          <button 
            className={`pn-tab ${activeTab === 'requests' ? 'active' : ''}`}
            onClick={() => setActiveTab('requests')}
          >
            📬 {t('professional.myRequests')}
            {pendingRequests.length > 0 && <span className="request-badge">{pendingRequests.length}</span>}
          </button>
        </div>

        <div className="pn-content">
          {activeTab === 'directory' && (
            <div className="directory-section">
              <div className="directory-filters">
                {filterTypes.map(ft => (
                  <button
                    key={ft.value}
                    className={`filter-chip ${filterType === ft.value ? 'active' : ''}`}
                    onClick={() => setFilterType(ft.value)}
                  >
                    {ft.label}
                  </button>
                ))}
              </div>

              <div className="professionals-list">
                {filteredProfessionals.map(prof => (
                  <div key={prof.id} className="professional-card">
                    <div className="prof-avatar">{prof.photo}</div>
                    <div className="prof-info">
                      <div className="prof-header">
                        <h4>{prof.name}</h4>
                        {prof.ingPartner && (
                          <span className="ing-partner-badge">ING Partner</span>
                        )}
                      </div>
                      <p className="prof-type">{prof.typeLabel} • {prof.firm}</p>
                      <p className="prof-location">📍 {prof.location}</p>
                      <div className="prof-specialties">
                        {prof.specialties.map((s, i) => (
                          <span key={i} className="specialty-tag">{s}</span>
                        ))}
                      </div>
                      <div className="prof-rating">
                        <span className="stars">★ {prof.rating}</span>
                        <span className="review-count">({prof.reviews} {t('professional.reviews')})</span>
                      </div>
                    </div>
                    <div className="prof-actions">
                      <span className={`availability ${prof.available ? 'available' : 'busy'}`}>
                        {prof.available 
                          ? t('professional.available')
                          : t('professional.busy')}
                      </span>
                      <button 
                        className="book-btn"
                        onClick={() => {
                          setSelectedProfessional(prof);
                          setShowBookingModal(true);
                        }}
                        disabled={!prof.available}
                      >
                        {t('professional.bookAppointment')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="services-section">
              <div className="services-grid">
                {services.map(service => (
                  <div key={service.id} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                    <div className="service-details">
                      <span className="service-price">{service.price}</span>
                      <span className="service-duration">⏱️ {service.duration}</span>
                    </div>
                    <button className="request-service-btn">
                      {t('professional.request')}
                    </button>
                  </div>
                ))}
              </div>

              <div className="ing-benefit-card">
                <div className="benefit-badge">🎁 ING Vault {t('professional.ingBenefit')}</div>
                <h4>{t('professional.discount')}</h4>
                <p>
                  {language === 'nl' 
                    ? 'Als ING klant ontvangt u automatisch korting bij onze partnerprofessionals.'
                    : 'As an ING customer, you automatically receive a discount with our partner professionals.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="requests-section">
              {pendingRequests.length > 0 ? (
                <div className="requests-list">
                  {pendingRequests.map(req => (
                    <div key={req.id} className="request-card">
                      <div className="request-status">
                        <span className={`status-indicator ${req.status}`}></span>
                        <span className="status-label">{req.statusLabel}</span>
                      </div>
                      <div className="request-details">
                        <h4>{req.service}</h4>
                        <p className="request-doc">📄 {req.document}</p>
                        <p className="request-prof">👤 {req.professional}</p>
                      </div>
                      <div className="request-timeline">
                        <div className="timeline-item">
                          <span className="timeline-label">{t('professional.submitted')}</span>
                          <span className="timeline-date">{req.submitted}</span>
                        </div>
                        <div className="timeline-item">
                          <span className="timeline-label">{t('professional.estComplete')}</span>
                          <span className="timeline-date">{req.estimated}</span>
                        </div>
                      </div>
                      <button className="view-request-btn">
                        {t('professional.view')}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-requests">
                  <span className="no-requests-icon">📭</span>
                  <h4>{t('professional.noActiveRequests')}</h4>
                  <p>
                    {language === 'nl' 
                      ? 'Wanneer u een service aanvraagt, verschijnt deze hier.'
                      : 'When you request a service, it will appear here.'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Booking Modal */}
        {showBookingModal && selectedProfessional && (
          <div className="booking-modal-overlay" onClick={() => setShowBookingModal(false)}>
            <div className="booking-modal" onClick={e => e.stopPropagation()}>
              <div className="booking-header">
                <h3>{t('professional.bookAppointment')}</h3>
                <button className="close-booking-btn" onClick={() => setShowBookingModal(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              
              <div className="booking-prof-info">
                <span className="booking-avatar">{selectedProfessional.photo}</span>
                <div>
                  <h4>{selectedProfessional.name}</h4>
                  <p>{selectedProfessional.typeLabel} • {selectedProfessional.firm}</p>
                </div>
              </div>

              <form className="booking-form">
                <div className="form-group">
                  <label>{t('professional.consultationType')}</label>
                  <select>
                    <option>{t('professional.videoCall')}</option>
                    <option>{t('professional.phoneCall')}</option>
                    <option>{t('professional.inPerson')}</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>{t('professional.preferredDate')}</label>
                  <input type="date" min={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="form-group">
                  <label>{t('professional.subject')}</label>
                  <textarea 
                    rows="3" 
                    placeholder={t('professional.subjectPlaceholder')}
                  ></textarea>
                </div>

                <div className="booking-actions">
                  <button type="button" className="cancel-booking-btn" onClick={() => setShowBookingModal(false)}>
                    {t('common.cancel')}
                  </button>
                  <button type="submit" className="confirm-booking-btn">
                    {t('professional.submitRequest')}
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

export default ProfessionalNetwork;
