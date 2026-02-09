import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './PremiumFeatures.css';

const PremiumFeatures = ({ isOpen, onClose, currentTier = 'basic' }) => {
  const { language, t } = useLanguage();
  const [selectedTier, setSelectedTier] = useState(null);

  const tiers = [
    {
      id: 'basic',
      name: 'Basic',
      price: t('premium.free'),
      priceAmount: 0,
      description: language === 'nl' 
        ? 'Essentiële functies voor documentbeheer' 
        : 'Essential features for document management',
      features: [
        { name: t('premium.storage5gb'), included: true },
        { name: t('premium.basicDocManagement'), included: true },
        { name: t('premium.pdfSigning'), included: true },
        { name: t('premium.twoFactorAuth'), included: true },
        { name: t('premium.emailSupport'), included: true },
        { name: t('premium.shareWith3'), included: true },
        { name: t('premium.aiAssistant'), included: false },
        { name: t('premium.professionalNetwork'), included: false },
        { name: t('premium.ingIntegration'), included: false },
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '€ 4,99',
      priceAmount: 4.99,
      pricePer: t('premium.perMonth'),
      description: language === 'nl' 
        ? 'Geavanceerde functies voor complete planning' 
        : 'Advanced features for complete planning',
      popular: true,
      features: [
        { name: t('premium.storage50gb'), included: true },
        { name: t('premium.everythingInBasic'), included: true },
        { name: t('premium.aiRecommendations'), included: true },
        { name: t('premium.financialTools'), included: true },
        { name: t('premium.familyVault10'), included: true },
        { name: t('premium.ingProductIntegration'), included: true },
        { name: t('premium.professionalNetworkAccess'), included: true },
        { name: t('premium.prioritySupport'), included: true },
        { name: t('premium.concierge'), included: false },
        { name: t('premium.legalCreditsFeature'), included: false },
      ],
    },
    {
      id: 'platinum',
      name: 'Platinum',
      price: '€ 14,99',
      priceAmount: 14.99,
      pricePer: t('premium.perMonth'),
      description: language === 'nl' 
        ? 'Complete service met persoonlijke begeleiding' 
        : 'Complete service with personal guidance',
      features: [
        { name: t('premium.unlimitedStorage'), included: true },
        { name: t('premium.everythingInPremium'), included: true },
        { name: t('premium.personalConcierge'), included: true },
        { name: t('premium.legalCreditsYear'), included: true },
        { name: t('premium.freeDocReview'), included: true },
        { name: t('premium.notaryDiscount'), included: true },
        { name: t('premium.phoneSupport'), included: true },
        { name: t('premium.estatePlanningSession'), included: true },
        { name: t('premium.annualAudit'), included: true },
      ],
    },
  ];

  // Concierge request form
  const [showConcierge, setShowConcierge] = useState(false);
  const conciergeServices = [
    {
      icon: '📝',
      title: t('premium.documentDrafting'),
      description: language === 'nl' 
        ? 'Laat ons uw testament of andere documenten opstellen'
        : 'Let us draft your will or other documents',
    },
    {
      icon: '📅',
      title: t('premium.scheduleAppointment'),
      description: language === 'nl' 
        ? 'Wij plannen uw afspraak met notaris of adviseur'
        : 'We schedule your appointment with notary or advisor',
    },
    {
      icon: '🔍',
      title: t('premium.documentReview'),
      description: language === 'nl' 
        ? 'Laat uw documenten controleren door experts'
        : 'Have your documents reviewed by experts',
    },
    {
      icon: '❓',
      title: t('premium.answerQuestion'),
      description: language === 'nl' 
        ? 'Krijg antwoord op uw juridische vragen'
        : 'Get answers to your legal questions',
    },
  ];

  // Legal credits info
  const legalCredits = {
    balance: 150,
    total: 200,
    used: 50,
    expiresAt: '2026-12-31',
    recentUsage: [
      { 
        date: '2026-01-15', 
        service: t('premium.documentReview'), 
        amount: 30 
      },
      { 
        date: '2026-01-10', 
        service: t('premium.legalAdvice'), 
        amount: 20 
      },
    ],
  };

  if (!isOpen) return null;

  return (
    <div className="premium-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="premium-modal">
        <div className="premium-header">
          <div className="premium-header-content">
            <span className="premium-icon">⭐</span>
            <div>
              <h2>{t('premium.title')}</h2>
              <p>{t('premium.subtitle')}</p>
            </div>
          </div>
          <button className="close-premium-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="premium-content">
          {/* Tier Comparison */}
          <div className="tiers-section">
            <div className="tiers-grid">
              {tiers.map(tier => (
                <div 
                  key={tier.id} 
                  className={`tier-card ${tier.popular ? 'popular' : ''} ${currentTier === tier.id ? 'current' : ''}`}
                >
                  {tier.popular && (
                    <span className="popular-badge">
                      {t('premium.mostPopular')}
                    </span>
                  )}
                  {currentTier === tier.id && (
                    <span className="current-badge">
                      {t('premium.currentPlan')}
                    </span>
                  )}
                  <h3>{tier.name}</h3>
                  <div className="tier-price">
                    <span className="price">{tier.price}</span>
                    {tier.pricePer && <span className="price-per">{tier.pricePer}</span>}
                  </div>
                  <p className="tier-description">{tier.description}</p>
                  
                  <ul className="tier-features">
                    {tier.features.map((feature, i) => (
                      <li key={i} className={feature.included ? 'included' : 'not-included'}>
                        {feature.included ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                            <polyline points="20,6 9,17 4,12"/>
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        )}
                        {feature.name}
                      </li>
                    ))}
                  </ul>

                  {currentTier !== tier.id ? (
                    <button 
                      className={`tier-btn ${tier.popular ? 'primary' : 'secondary'}`}
                      onClick={() => setSelectedTier(tier.id)}
                    >
                      {tier.priceAmount === 0 
                        ? t('premium.currentOption')
                        : t('premium.upgrade')}
                    </button>
                  ) : (
                    <button className="tier-btn current" disabled>
                      {t('premium.yourCurrentPlan')}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Premium Features Sections */}
          {(currentTier === 'premium' || currentTier === 'platinum') && (
            <>
              {/* Concierge Service */}
              <div className="feature-section">
                <div className="section-header">
                  <h3>🎩 {t('premium.conciergeService')}</h3>
                  {currentTier === 'platinum' && (
                    <span className="included-badge">
                      {t('premium.included')}
                    </span>
                  )}
                </div>
                
                <div className="concierge-services">
                  {conciergeServices.map((service, i) => (
                    <div key={i} className="concierge-card">
                      <span className="concierge-icon">{service.icon}</span>
                      <h4>{service.title}</h4>
                      <p>{service.description}</p>
                      <button className="request-service-btn">
                        {t('premium.requestService')}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legal Credits */}
              {currentTier === 'platinum' && (
                <div className="feature-section">
                  <div className="section-header">
                    <h3>⚖️ {t('premium.legalCredits')}</h3>
                  </div>
                  
                  <div className="credits-card">
                    <div className="credits-balance">
                      <div className="balance-visual">
                        <svg viewBox="0 0 36 36" className="credits-circle">
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="3"
                          />
                          <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#FF6200"
                            strokeWidth="3"
                            strokeDasharray={`${(legalCredits.balance / legalCredits.total) * 100}, 100`}
                          />
                        </svg>
                        <div className="balance-text">
                          <span className="balance-amount">€ {legalCredits.balance}</span>
                          <span className="balance-label">{t('premium.available')}</span>
                        </div>
                      </div>
                      <div className="balance-info">
                        <p>
                          {language === 'nl' 
                            ? `€ ${legalCredits.used} van € ${legalCredits.total} gebruikt`
                            : `€ ${legalCredits.used} of € ${legalCredits.total} used`}
                        </p>
                        <span className="expires">
                          {t('premium.expiresOn')} {legalCredits.expiresAt}
                        </span>
                      </div>
                    </div>

                    <div className="credits-history">
                      <h4>{t('premium.recentUsage')}</h4>
                      <ul>
                        {legalCredits.recentUsage.map((item, i) => (
                          <li key={i}>
                            <span className="usage-service">{item.service}</span>
                            <span className="usage-date">{item.date}</span>
                            <span className="usage-amount">-€ {item.amount}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ING Customer Benefit */}
          <div className="ing-benefit">
            <div className="ing-logo">ING</div>
            <div className="benefit-content">
              <h4>{t('premium.ingCustomerBenefit')}</h4>
              <p>
                {language === 'nl' 
                  ? 'Als ING klant ontvangt u 20% korting op Premium en Platinum abonnementen.'
                  : 'As an ING customer, you receive 20% discount on Premium and Platinum subscriptions.'}
              </p>
            </div>
            <span className="discount-badge">-20%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumFeatures;
