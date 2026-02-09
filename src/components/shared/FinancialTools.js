import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './FinancialTools.css';

const FinancialTools = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('networth');

  // Sample financial data
  const assets = [
    { category: t('financial.bankAccounts'), items: [
      { name: 'ING Betaalrekening', value: 12500 },
      { name: 'ING Spaarrekening', value: 45000 },
      { name: 'ING Deposito', value: 25000 },
    ]},
    { category: t('financial.investments'), items: [
      { name: 'ING Beleggingsrekening', value: 85000 },
      { name: 'Pensioenopbouw', value: 120000 },
    ]},
    { category: t('financial.realEstate'), items: [
      { name: t('financial.homeUtrecht'), value: 450000 },
    ]},
    { category: t('financial.otherAssets'), items: [
      { name: t('financial.vehicle'), value: 18000 },
      { name: 'Crypto Portfolio', value: 8500 },
    ]},
  ];

  const liabilities = [
    { category: t('financial.mortgage'), items: [
      { name: 'ING Hypotheek', value: 285000 },
    ]},
    { category: t('financial.loans'), items: [
      { name: t('financial.studentLoan'), value: 12000 },
    ]},
  ];

  const totalAssets = assets.reduce((sum, cat) => 
    sum + cat.items.reduce((s, item) => s + item.value, 0), 0);
  const totalLiabilities = liabilities.reduce((sum, cat) => 
    sum + cat.items.reduce((s, item) => s + item.value, 0), 0);
  const netWorth = totalAssets - totalLiabilities;

  // Beneficiary distribution
  const beneficiaries = [
    { name: 'Emma Pietersen', relationship: t('financial.spouse'), percentage: 50, color: '#FF6200' },
    { name: 'Lucas Pietersen', relationship: t('financial.son'), percentage: 25, color: '#3B82F6' },
    { name: 'Sophie Pietersen', relationship: t('financial.daughter'), percentage: 25, color: '#22C55E' },
  ];

  // Estate tax estimation (simplified Dutch calculation)
  const exemptAmount = 723526; // Partner exemption 2024
  const taxableEstate = Math.max(0, netWorth - exemptAmount);
  const estimatedTax = taxableEstate * 0.2; // Simplified 20% rate

  // Insurance gaps
  const insuranceGaps = [
    { 
      type: t('financial.lifeInsurance'),
      current: 250000,
      recommended: 450000,
      gap: 200000,
      priority: 'high'
    },
    { 
      type: t('financial.disabilityInsurance'),
      current: 0,
      recommended: 36000,
      gap: 36000,
      priority: 'high'
    },
    { 
      type: t('financial.burialInsurance'),
      current: 8000,
      recommended: 12000,
      gap: 4000,
      priority: 'medium'
    },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(language === 'nl' ? 'nl-NL' : 'en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (!isOpen) return null;

  return (
    <div className="financial-tools-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="financial-tools-modal">
        <div className="financial-header">
          <div className="financial-header-content">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
            </svg>
            <div>
              <h2>{t('financial.title')}</h2>
              <p>{t('financial.subtitle')}</p>
            </div>
          </div>
          <button className="close-financial-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="financial-tabs">
          <button 
            className={`fin-tab ${activeTab === 'networth' ? 'active' : ''}`}
            onClick={() => setActiveTab('networth')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
            </svg>
            {t('financial.netWorth')}
          </button>
          <button 
            className={`fin-tab ${activeTab === 'distribution' ? 'active' : ''}`}
            onClick={() => setActiveTab('distribution')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2v10l4.5 4.5"/>
            </svg>
            {t('financial.distribution')}
          </button>
          <button 
            className={`fin-tab ${activeTab === 'tax' ? 'active' : ''}`}
            onClick={() => setActiveTab('tax')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            {t('financial.estateTax')}
          </button>
          <button 
            className={`fin-tab ${activeTab === 'insurance' ? 'active' : ''}`}
            onClick={() => setActiveTab('insurance')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            {t('financial.insurance')}
          </button>
        </div>

        <div className="financial-content">
          {activeTab === 'networth' && (
            <div className="networth-section">
              {/* Net Worth Summary */}
              <div className="networth-summary">
                <div className="networth-card total-assets">
                  <span className="label">{t('financial.totalAssets')}</span>
                  <span className="value positive">{formatCurrency(totalAssets)}</span>
                </div>
                <div className="networth-operator">−</div>
                <div className="networth-card total-liabilities">
                  <span className="label">{t('financial.totalLiabilities')}</span>
                  <span className="value negative">{formatCurrency(totalLiabilities)}</span>
                </div>
                <div className="networth-operator">=</div>
                <div className="networth-card net-worth">
                  <span className="label">{t('financial.netWorth')}</span>
                  <span className="value">{formatCurrency(netWorth)}</span>
                </div>
              </div>

              {/* Assets Breakdown */}
              <div className="breakdown-section">
                <h3>{t('financial.assets')}</h3>
                {assets.map((category, idx) => (
                  <div key={idx} className="breakdown-category">
                    <h4>{category.category}</h4>
                    {category.items.map((item, i) => (
                      <div key={i} className="breakdown-item">
                        <span>{item.name}</span>
                        <span className="amount positive">{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Liabilities Breakdown */}
              <div className="breakdown-section liabilities">
                <h3>{t('financial.liabilities')}</h3>
                {liabilities.map((category, idx) => (
                  <div key={idx} className="breakdown-category">
                    <h4>{category.category}</h4>
                    {category.items.map((item, i) => (
                      <div key={i} className="breakdown-item">
                        <span>{item.name}</span>
                        <span className="amount negative">-{formatCurrency(item.value)}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'distribution' && (
            <div className="distribution-section">
              <div className="distribution-chart">
                <div className="pie-chart">
                  <svg viewBox="0 0 100 100">
                    {beneficiaries.reduce((acc, ben, idx) => {
                      const startAngle = acc.angle;
                      const angle = (ben.percentage / 100) * 360;
                      const endAngle = startAngle + angle;
                      
                      const x1 = 50 + 45 * Math.cos((startAngle - 90) * Math.PI / 180);
                      const y1 = 50 + 45 * Math.sin((startAngle - 90) * Math.PI / 180);
                      const x2 = 50 + 45 * Math.cos((endAngle - 90) * Math.PI / 180);
                      const y2 = 50 + 45 * Math.sin((endAngle - 90) * Math.PI / 180);
                      
                      const largeArc = angle > 180 ? 1 : 0;
                      
                      acc.paths.push(
                        <path
                          key={idx}
                          d={`M 50 50 L ${x1} ${y1} A 45 45 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={ben.color}
                        />
                      );
                      
                      acc.angle = endAngle;
                      return acc;
                    }, { angle: 0, paths: [] }).paths}
                  </svg>
                  <div className="pie-center">
                    <span>{formatCurrency(netWorth)}</span>
                  </div>
                </div>
              </div>

              <div className="beneficiary-list">
                <h3>{t('financial.beneficiaries')}</h3>
                {beneficiaries.map((ben, idx) => (
                  <div key={idx} className="beneficiary-row">
                    <div className="ben-color" style={{ background: ben.color }}></div>
                    <div className="ben-info">
                      <span className="ben-name">{ben.name}</span>
                      <span className="ben-relation">{ben.relationship}</span>
                    </div>
                    <div className="ben-values">
                      <span className="ben-percentage">{ben.percentage}%</span>
                      <span className="ben-amount">{formatCurrency(netWorth * ben.percentage / 100)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="distribution-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>
                  {language === 'nl' 
                    ? 'Dit is een vereenvoudigde weergave. Neem contact op met een notaris voor precieze verdeling.'
                    : 'This is a simplified view. Contact a notary for precise distribution.'}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'tax' && (
            <div className="tax-section">
              <div className="tax-estimate-card">
                <h3>{t('financial.estimatedEstateTax')}</h3>
                <div className="tax-breakdown">
                  <div className="tax-row">
                    <span>{t('financial.netEstate')}</span>
                    <span>{formatCurrency(netWorth)}</span>
                  </div>
                  <div className="tax-row">
                    <span>{t('financial.spouseExemption')}</span>
                    <span className="negative">-{formatCurrency(exemptAmount)}</span>
                  </div>
                  <div className="tax-row total">
                    <span>{t('financial.taxableAmount')}</span>
                    <span>{formatCurrency(taxableEstate)}</span>
                  </div>
                  <div className="tax-row estimate">
                    <span>{t('financial.estimatedTax')}</span>
                    <span className="tax-amount">{formatCurrency(estimatedTax)}</span>
                  </div>
                </div>
              </div>

              <div className="tax-tips">
                <h4>{t('financial.taxTips')}</h4>
                <ul>
                  <li>
                    <span className="tip-icon">🎁</span>
                    {language === 'nl' 
                      ? 'Jaarlijkse schenkingsvrijstelling: €6.633 per kind'
                      : 'Annual gift exemption: €6,633 per child'}
                  </li>
                  <li>
                    <span className="tip-icon">🏠</span>
                    {language === 'nl' 
                      ? 'Schenking eigen woning: tot €31.813 belastingvrij'
                      : 'Home purchase gift: up to €31,813 tax-free'}
                  </li>
                  <li>
                    <span className="tip-icon">💼</span>
                    {language === 'nl' 
                      ? 'Overweeg een testamentaire trust voor complexe situaties'
                      : 'Consider a testamentary trust for complex situations'}
                  </li>
                </ul>
              </div>

              <div className="tax-disclaimer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <span>
                  {language === 'nl' 
                    ? 'Dit is een schatting. Raadpleeg een belastingadviseur voor persoonlijk advies.'
                    : 'This is an estimate. Consult a tax advisor for personal advice.'}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'insurance' && (
            <div className="insurance-section">
              <div className="insurance-summary">
                <h3>{t('financial.insuranceAnalysis')}</h3>
                <p>
                  {language === 'nl' 
                    ? 'Vergelijking van uw huidige dekking met aanbevolen niveaus'
                    : 'Comparison of your current coverage with recommended levels'}
                </p>
              </div>

              <div className="insurance-gaps">
                {insuranceGaps.map((ins, idx) => (
                  <div key={idx} className={`insurance-gap-card priority-${ins.priority}`}>
                    <div className="gap-header">
                      <span className="gap-type">{ins.type}</span>
                      <span className={`gap-badge ${ins.priority}`}>
                        {ins.priority === 'high' 
                          ? t('financial.highPriority')
                          : t('financial.medium')}
                      </span>
                    </div>
                    <div className="gap-bars">
                      <div className="gap-bar-container">
                        <div className="gap-bar current" style={{ width: `${(ins.current / ins.recommended) * 100}%` }}></div>
                        <div className="gap-bar recommended"></div>
                      </div>
                    </div>
                    <div className="gap-values">
                      <div className="gap-value">
                        <span className="label">{t('financial.current')}</span>
                        <span className="value">{formatCurrency(ins.current)}</span>
                      </div>
                      <div className="gap-value">
                        <span className="label">{t('financial.recommended')}</span>
                        <span className="value">{formatCurrency(ins.recommended)}</span>
                      </div>
                      <div className="gap-value gap">
                        <span className="label">{t('financial.gap')}</span>
                        <span className="value negative">{formatCurrency(ins.gap)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="consult-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                {t('financial.speakAdvisor')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FinancialTools;
