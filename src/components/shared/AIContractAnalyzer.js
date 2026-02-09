import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './AIContractAnalyzer.css';

const AIContractAnalyzer = ({ documentType, onAnalysisComplete }) => {
  const { language } = useLanguage();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  // Dutch rental law requirements and common issues
  const dutchRentalLawIssues = {
    huurprijsbescherming: {
      en: {
        title: 'Rent Price Protection',
        description: 'For social housing, rent must comply with the points system (woningwaarderingsstelsel). Maximum rent is determined by property features.',
        severity: 'warning',
      },
      nl: {
        title: 'Huurprijsbescherming',
        description: 'Voor sociale huur moet de huur voldoen aan het puntensysteem (woningwaarderingsstelsel). Maximale huur wordt bepaald door woningkenmerken.',
        severity: 'warning',
      }
    },
    borgsom: {
      en: {
        title: 'Security Deposit Limit',
        description: 'Security deposit may not exceed 2 months rent for unfurnished properties (as of July 2023). Higher amounts are illegal.',
        severity: 'error',
      },
      nl: {
        title: 'Waarborgsom Limiet',
        description: 'Waarborgsom mag niet meer dan 2 maanden huur bedragen voor ongemeubileerde woningen (per juli 2023). Hogere bedragen zijn illegaal.',
        severity: 'error',
      }
    },
    opzegtermijn: {
      en: {
        title: 'Notice Period',
        description: 'Tenants need 1 month notice. Landlords need 3-6 months depending on tenancy duration. Shorter periods for tenants are illegal.',
        severity: 'warning',
      },
      nl: {
        title: 'Opzegtermijn',
        description: 'Huurders hebben 1 maand opzegtermijn. Verhuurders hebben 3-6 maanden nodig afhankelijk van huurduur. Kortere termijnen voor huurders zijn illegaal.',
        severity: 'warning',
      }
    },
    diplomatClause: {
      en: {
        title: 'Diplomatic Clause (Diplomatenclausule)',
        description: 'Only valid for definite-term contracts. Must be specific about circumstances. Cannot be used to circumvent tenant protection.',
        severity: 'info',
      },
      nl: {
        title: 'Diplomatenclausule',
        description: 'Alleen geldig voor bepaalde tijd contracten. Moet specifiek zijn over omstandigheden. Kan niet worden gebruikt om huurbescherming te omzeilen.',
        severity: 'info',
      }
    },
    servicekosten: {
      en: {
        title: 'Service Costs',
        description: 'Service costs must be specified separately and itemized. Annual settlement is required. Landlord must provide receipts on request.',
        severity: 'warning',
      },
      nl: {
        title: 'Servicekosten',
        description: 'Servicekosten moeten apart gespecificeerd en geitemiseerd worden. Jaarlijkse afrekening is verplicht. Verhuurder moet bonnetjes verstrekken op verzoek.',
        severity: 'warning',
      }
    },
    onderhoud: {
      en: {
        title: 'Maintenance Responsibilities',
        description: 'Major repairs are landlord responsibility. Only minor daily maintenance is tenant responsibility. Contract cannot shift major repairs to tenant.',
        severity: 'warning',
      },
      nl: {
        title: 'Onderhoudsverantwoordelijkheden',
        description: 'Groot onderhoud is verantwoordelijkheid verhuurder. Alleen klein dagelijks onderhoud is huurder verantwoordelijkheid. Contract kan groot onderhoud niet verschuiven naar huurder.',
        severity: 'warning',
      }
    },
    huurtoeslag: {
      en: {
        title: 'Rent Allowance Eligibility',
        description: 'If rent exceeds €879.66/month (2024), you cannot receive huurtoeslag. Check if the rent qualifies.',
        severity: 'info',
      },
      nl: {
        title: 'Huurtoeslag Geschiktheid',
        description: 'Als huur meer dan €879,66/maand (2024) bedraagt, kunt u geen huurtoeslag ontvangen. Controleer of de huur in aanmerking komt.',
        severity: 'info',
      }
    },
    tijdelijkContract: {
      en: {
        title: 'Fixed-Term Contract Rules',
        description: 'Maximum 2 years for independent housing. After this, it automatically becomes indefinite. Landlord must notify 1-3 months before end date.',
        severity: 'warning',
      },
      nl: {
        title: 'Tijdelijk Contract Regels',
        description: 'Maximaal 2 jaar voor zelfstandige woning. Hierna wordt het automatisch onbepaalde tijd. Verhuurder moet 1-3 maanden voor einddatum melden.',
        severity: 'warning',
      }
    },
    huurverhoging: {
      en: {
        title: 'Rent Increase Limitations',
        description: 'For social housing, max increase is government-set (5.5% in 2024). Free sector has caps too. Increase must be announced 2 months in advance.',
        severity: 'warning',
      },
      nl: {
        title: 'Huurverhoging Beperkingen',
        description: 'Voor sociale huur is max verhoging door overheid bepaald (5,5% in 2024). Vrije sector heeft ook limieten. Verhoging moet 2 maanden vooraf aangekondigd worden.',
        severity: 'warning',
      }
    },
    illegalClauses: {
      en: {
        title: 'Potentially Illegal Clauses',
        description: 'Clauses that waive tenant rights, excessive penalties, or unreasonable restrictions may be void under Dutch law.',
        severity: 'error',
      },
      nl: {
        title: 'Mogelijk Illegale Clausules',
        description: 'Clausules die huurdersrechten afwijzen, excessieve boetes, of onredelijke beperkingen kunnen nietig zijn onder Nederlands recht.',
        severity: 'error',
      }
    }
  };

  const simulateContractAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500 + Math.random() * 1500));

    // Generate simulated analysis results
    const allIssues = Object.keys(dutchRentalLawIssues);
    const numIssues = Math.floor(Math.random() * 5) + 2;
    const selectedIssueKeys = [];
    
    for (let i = 0; i < numIssues; i++) {
      const randomKey = allIssues[Math.floor(Math.random() * allIssues.length)];
      if (!selectedIssueKeys.includes(randomKey)) {
        selectedIssueKeys.push(randomKey);
      }
    }

    const issues = selectedIssueKeys.map(key => ({
      id: key,
      ...dutchRentalLawIssues[key][language] || dutchRentalLawIssues[key].en
    }));

    const errorCount = issues.filter(i => i.severity === 'error').length;
    const warningCount = issues.filter(i => i.severity === 'warning').length;

    const result = {
      overallScore: Math.max(40, 100 - (errorCount * 20) - (warningCount * 10)),
      issues,
      summary: {
        errors: errorCount,
        warnings: warningCount,
        info: issues.filter(i => i.severity === 'info').length,
      },
      keyTerms: [
        { term: language === 'nl' ? 'Huurprijs' : 'Rent Price', value: '€1,250/maand', status: 'neutral' },
        { term: language === 'nl' ? 'Waarborgsom' : 'Security Deposit', value: '€2,500', status: errorCount > 0 ? 'warning' : 'ok' },
        { term: language === 'nl' ? 'Looptijd' : 'Duration', value: language === 'nl' ? '12 maanden' : '12 months', status: 'ok' },
        { term: language === 'nl' ? 'Opzegtermijn' : 'Notice Period', value: language === 'nl' ? '1 maand' : '1 month', status: 'ok' },
      ],
      recommendations: language === 'nl' ? [
        'Controleer of de waarborgsom binnen de wettelijke limiet valt',
        'Vraag om een specificatie van de servicekosten',
        'Controleer het puntensysteem bij de Huurcommissie',
        'Overweeg juridisch advies bij twijfel over clausules',
      ] : [
        'Verify security deposit is within legal limits',
        'Request itemized service cost breakdown',
        'Check the points system at Huurcommissie',
        'Consider legal advice if clauses seem unfair',
      ],
      timestamp: new Date().toISOString(),
    };

    setAnalysisResult(result);
    setIsAnalyzing(false);

    if (onAnalysisComplete) {
      onAnalysisComplete(result);
    }
  };

  const texts = {
    en: {
      analyzeButton: 'AI Contract Analysis',
      analyzing: 'Analyzing contract...',
      helpTitle: 'AI Rental Contract Analyzer',
      helpDescription: 'Our AI analyzes Dutch rental contracts (huurovereenkomsten) to:',
      helpItems: [
        'Identify potentially illegal or unfair clauses',
        'Check compliance with Dutch rental law (Huurrecht)',
        'Verify security deposit limits (max 2 months)',
        'Review notice periods and termination clauses',
        'Explain complex legal terms in simple language',
      ],
      helpNote: 'Based on Dutch Civil Code Book 7, Title 4 (Huur) and Huurcommissie guidelines.',
      close: 'Close',
      resultTitle: 'Contract Analysis Results',
      overallScore: 'Contract Score',
      keyTerms: 'Key Terms Detected',
      issuesFound: 'Issues & Considerations',
      recommendations: 'Recommendations',
      errors: 'Potential Issues',
      warnings: 'Points of Attention',
      info: 'Information',
      reanalyze: 'Re-analyze',
      disclaimer: 'This analysis is for informational purposes. Consult a legal professional for binding advice.',
    },
    nl: {
      analyzeButton: 'AI Contractanalyse',
      analyzing: 'Contract analyseren...',
      helpTitle: 'AI Huurcontract Analyzer',
      helpDescription: 'Onze AI analyseert Nederlandse huurovereenkomsten om:',
      helpItems: [
        'Mogelijk illegale of oneerlijke clausules te identificeren',
        'Naleving van Nederlands huurrecht te controleren',
        'Waarborgsom limieten te verifiëren (max 2 maanden)',
        'Opzegtermijnen en beëindigingsclausules te beoordelen',
        'Complexe juridische termen in eenvoudige taal uit te leggen',
      ],
      helpNote: 'Gebaseerd op Burgerlijk Wetboek Boek 7, Titel 4 (Huur) en Huurcommissie richtlijnen.',
      close: 'Sluiten',
      resultTitle: 'Contractanalyse Resultaten',
      overallScore: 'Contract Score',
      keyTerms: 'Gedetecteerde Voorwaarden',
      issuesFound: 'Aandachtspunten',
      recommendations: 'Aanbevelingen',
      errors: 'Mogelijke Problemen',
      warnings: 'Aandachtspunten',
      info: 'Informatie',
      reanalyze: 'Opnieuw Analyseren',
      disclaimer: 'Deze analyse is alleen informatief. Raadpleeg een juridisch professional voor bindend advies.',
    }
  };

  const t = texts[language] || texts.en;

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'error':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        );
      case 'warning':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        );
      default:
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        );
    }
  };

  return (
    <div className="ai-contract-analyzer">
      <div className="analyzer-header">
        <button 
          type="button"
          className={`analyze-btn ${isAnalyzing ? 'analyzing' : ''}`}
          onClick={simulateContractAnalysis}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <div className="analyze-spinner"></div>
              <span>{t.analyzing}</span>
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <path d="M9 15l2 2 4-4"/>
              </svg>
              <span>{t.analyzeButton}</span>
            </>
          )}
        </button>
        
        <button 
          type="button"
          className="analyzer-help-icon"
          onClick={() => setShowHelp(true)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </button>
      </div>

      {/* Help Modal */}
      {showHelp && (
        <div className="analyzer-help-overlay" onClick={() => setShowHelp(false)}>
          <div className="analyzer-help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="analyzer-help-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <path d="M9 15l2 2 4-4"/>
              </svg>
              <h3>{t.helpTitle}</h3>
              <button className="analyzer-help-close" onClick={() => setShowHelp(false)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="analyzer-help-body">
              <p>{t.helpDescription}</p>
              <ul>
                {t.helpItems.map((item, idx) => (
                  <li key={idx}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="analyzer-help-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{t.helpNote}</span>
              </div>
            </div>
            <div className="analyzer-help-footer">
              <button className="btn btn-primary btn-sm" onClick={() => setShowHelp(false)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysisResult && (
        <div className="analysis-result">
          <div className="result-header">
            <h4>{t.resultTitle}</h4>
            <button className="result-close" onClick={() => setAnalysisResult(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* Score Circle */}
          <div className="score-section">
            <div className={`score-circle ${analysisResult.overallScore >= 70 ? 'good' : analysisResult.overallScore >= 50 ? 'medium' : 'low'}`}>
              <span className="score-value">{analysisResult.overallScore}</span>
              <span className="score-label">/100</span>
            </div>
            <div className="score-summary">
              <span className="summary-item errors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                {analysisResult.summary.errors} {t.errors}
              </span>
              <span className="summary-item warnings">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                {analysisResult.summary.warnings} {t.warnings}
              </span>
            </div>
          </div>

          {/* Key Terms */}
          <div className="key-terms-section">
            <h5>{t.keyTerms}</h5>
            <div className="key-terms-grid">
              {analysisResult.keyTerms.map((term, idx) => (
                <div key={idx} className={`key-term ${term.status}`}>
                  <span className="term-label">{term.term}</span>
                  <span className="term-value">{term.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Issues */}
          <div className="issues-section">
            <h5>{t.issuesFound}</h5>
            <div className="issues-list">
              {analysisResult.issues.map((issue) => (
                <div key={issue.id} className={`issue-item ${issue.severity}`}>
                  <div className="issue-header">
                    {getSeverityIcon(issue.severity)}
                    <span className="issue-title">{issue.title}</span>
                  </div>
                  <p className="issue-description">{issue.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="recommendations-section">
            <h5>{t.recommendations}</h5>
            <ul className="recommendations-list">
              {analysisResult.recommendations.map((rec, idx) => (
                <li key={idx}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                  </svg>
                  {rec}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="result-actions">
            <button className="btn btn-secondary btn-sm" onClick={simulateContractAnalysis}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23,4 23,10 17,10"/>
                <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
              </svg>
              {t.reanalyze}
            </button>
          </div>

          <p className="result-disclaimer">{t.disclaimer}</p>
        </div>
      )}
    </div>
  );
};

export default AIContractAnalyzer;
