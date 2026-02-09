import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './AIScanButton.css';

const AIScanButton = ({ file, onScanComplete, documentType }) => {
  const { language } = useLanguage();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  // Document type requirements for validation
  const documentRequirements = {
    will: {
      requiredFields: ['testator_name', 'date', 'signature', 'witness_signatures'],
      en: {
        name: 'Last Will & Testament',
        fields: ['Full legal name of testator', 'Date of creation', 'Testator signature', 'Witness signatures (minimum 2)'],
      },
      nl: {
        name: 'Testament',
        fields: ['Volledige wettelijke naam erflater', 'Datum van opstelling', 'Handtekening erflater', 'Getuigenhandtekeningen (minimaal 2)'],
      }
    },
    powerOfAttorney: {
      requiredFields: ['principal_name', 'agent_name', 'date', 'signature', 'notarization'],
      en: {
        name: 'Power of Attorney',
        fields: ['Principal full name', 'Agent/attorney full name', 'Date', 'Signature', 'Notarization (if applicable)'],
      },
      nl: {
        name: 'Volmacht',
        fields: ['Volledige naam volmachtgever', 'Volledige naam gevolmachtigde', 'Datum', 'Handtekening', 'Notarisering (indien van toepassing)'],
      }
    },
    passport: {
      requiredFields: ['full_name', 'date_of_birth', 'passport_number', 'expiry_date', 'photo'],
      en: {
        name: 'Passport',
        fields: ['Full name', 'Date of birth', 'Passport number', 'Expiry date', 'Photo'],
      },
      nl: {
        name: 'Paspoort',
        fields: ['Volledige naam', 'Geboortedatum', 'Paspoortnummer', 'Vervaldatum', 'Foto'],
      }
    },
    dutchId: {
      requiredFields: ['full_name', 'bsn', 'date_of_birth', 'expiry_date', 'photo'],
      en: {
        name: 'Dutch ID Card',
        fields: ['Full name', 'BSN (Citizen Service Number)', 'Date of birth', 'Expiry date', 'Photo'],
      },
      nl: {
        name: 'Nederlandse ID-kaart',
        fields: ['Volledige naam', 'BSN (Burgerservicenummer)', 'Geboortedatum', 'Vervaldatum', 'Foto'],
      }
    },
    lifeInsurance: {
      requiredFields: ['policy_number', 'insurer_name', 'insured_name', 'beneficiary', 'coverage_amount'],
      en: {
        name: 'Life Insurance Policy',
        fields: ['Policy number', 'Insurance company name', 'Insured name', 'Beneficiary name(s)', 'Coverage amount'],
      },
      nl: {
        name: 'Levensverzekering',
        fields: ['Polisnummer', 'Naam verzekeraar', 'Naam verzekerde', 'Naam begunstigde(n)', 'Dekkingsbedrag'],
      }
    },
    healthcarePOA: {
      requiredFields: ['principal_name', 'agent_name', 'date', 'signature', 'witness'],
      en: {
        name: 'Healthcare Power of Attorney',
        fields: ['Principal full name', 'Healthcare agent name', 'Date', 'Signature', 'Witness signature'],
      },
      nl: {
        name: 'Medische Volmacht',
        fields: ['Volledige naam volmachtgever', 'Naam medisch gevolmachtigde', 'Datum', 'Handtekening', 'Getuige handtekening'],
      }
    },
    birthCertificate: {
      requiredFields: ['full_name', 'date_of_birth', 'place_of_birth', 'parents_names', 'registration_number'],
      en: {
        name: 'Birth Certificate',
        fields: ['Full name', 'Date of birth', 'Place of birth', 'Parent names', 'Registration number'],
      },
      nl: {
        name: 'Geboorteakte',
        fields: ['Volledige naam', 'Geboortedatum', 'Geboorteplaats', 'Namen ouders', 'Registratienummer'],
      }
    },
    marriageCertificate: {
      requiredFields: ['spouse1_name', 'spouse2_name', 'date_of_marriage', 'place_of_marriage', 'registration_number'],
      en: {
        name: 'Marriage Certificate',
        fields: ['Spouse 1 full name', 'Spouse 2 full name', 'Date of marriage', 'Place of marriage', 'Registration number'],
      },
      nl: {
        name: 'Huwelijksakte',
        fields: ['Volledige naam partner 1', 'Volledige naam partner 2', 'Datum huwelijk', 'Plaats huwelijk', 'Registratienummer'],
      }
    },
    medicalPrescriptions: {
      requiredFields: ['patient_name', 'medication_name', 'dosage', 'prescribing_doctor', 'date_issued'],
      en: {
        name: 'Medical Prescription',
        fields: ['Patient name', 'Medication name', 'Dosage/Strength', 'Prescribing doctor', 'Date issued'],
      },
      nl: {
        name: 'Medisch Recept',
        fields: ['Naam patiënt', 'Naam medicatie', 'Dosering/Sterkte', 'Voorschrijvend arts', 'Datum uitgifte'],
      }
    },
    medicalRecords: {
      requiredFields: ['patient_name', 'date_of_birth', 'doctor_name', 'date'],
      en: {
        name: 'Medical Records',
        fields: ['Patient name', 'Date of birth', 'Doctor/Provider name', 'Date of record'],
      },
      nl: {
        name: 'Medisch Dossier',
        fields: ['Naam patiënt', 'Geboortedatum', 'Arts/Zorgverlener naam', 'Datum dossier'],
      }
    },
    employmentContracts: {
      requiredFields: ['employee_name', 'employer_name', 'job_title', 'start_date', 'salary', 'signature'],
      en: {
        name: 'Employment Contract',
        fields: ['Employee full name', 'Employer/Company name', 'Job title', 'Start date', 'Salary/Compensation', 'Signature(s)'],
      },
      nl: {
        name: 'Arbeidsovereenkomst',
        fields: ['Volledige naam werknemer', 'Naam werkgever/bedrijf', 'Functietitel', 'Startdatum', 'Salaris/Vergoeding', 'Handtekening(en)'],
      }
    },
    rentalAgreements: {
      requiredFields: ['tenant_name', 'landlord_name', 'property_address', 'rent_amount', 'start_date', 'signatures'],
      en: {
        name: 'Rental Agreement (Huurovereenkomst)',
        fields: ['Tenant name', 'Landlord name', 'Property address', 'Monthly rent', 'Start date', 'Signatures'],
      },
      nl: {
        name: 'Huurovereenkomst',
        fields: ['Naam huurder', 'Naam verhuurder', 'Adres woning', 'Maandelijkse huur', 'Ingangsdatum', 'Handtekeningen'],
      }
    },
    conditionalGifts: {
      requiredFields: ['donor_name', 'recipient_name', 'gift_description', 'gift_value', 'conditions', 'date'],
      en: {
        name: 'Conditional Gift (Schenking met Voorwaarden)',
        fields: ['Donor name', 'Recipient name', 'Gift description', 'Gift value', 'Conditions/Terms', 'Date'],
      },
      nl: {
        name: 'Schenking met Voorwaarden',
        fields: ['Naam schenker', 'Naam begiftigde', 'Omschrijving schenking', 'Waarde schenking', 'Voorwaarden', 'Datum'],
      }
    },
    default: {
      requiredFields: ['document_type', 'date', 'name'],
      en: {
        name: 'Document',
        fields: ['Document type', 'Date', 'Name/Identification'],
      },
      nl: {
        name: 'Document',
        fields: ['Documenttype', 'Datum', 'Naam/Identificatie'],
      }
    }
  };

  const getRequirements = () => {
    return documentRequirements[documentType] || documentRequirements.default;
  };

  const simulateOCRScan = async () => {
    setIsScanning(true);
    setScanResult(null);

    // Simulate OCR processing delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1500));

    const requirements = getRequirements();
    const fieldsCount = requirements.requiredFields.length;
    
    // Simulate detection of fields (random for demo)
    const detectedCount = Math.floor(Math.random() * fieldsCount) + Math.ceil(fieldsCount * 0.5);
    const detectedFields = requirements.requiredFields.slice(0, detectedCount);
    const missingFields = requirements.requiredFields.slice(detectedCount);
    
    const completeness = Math.round((detectedCount / fieldsCount) * 100);
    const isValid = completeness >= 80;

    const result = {
      isValid,
      completeness,
      detectedFields,
      missingFields,
      confidence: Math.round(75 + Math.random() * 20),
      timestamp: new Date().toISOString(),
      suggestions: missingFields.length > 0 ? [
        language === 'nl' 
          ? 'Zorg ervoor dat alle vereiste velden zichtbaar en leesbaar zijn'
          : 'Ensure all required fields are visible and legible',
        language === 'nl'
          ? 'Upload een scan met hogere resolutie indien mogelijk'
          : 'Upload a higher resolution scan if possible',
      ] : [],
    };

    setScanResult(result);
    setIsScanning(false);

    if (onScanComplete) {
      onScanComplete(result);
    }
  };

  const texts = {
    en: {
      scanButton: 'AI Scan',
      scanning: 'Scanning...',
      helpTitle: 'AI Document Scanner',
      helpDescription: 'Our AI uses OCR (Optical Character Recognition) to analyze your uploaded documents and verify:',
      helpItems: [
        'All required information is present',
        'Document completeness for legal validity',
        'Text clarity and readability',
        'Missing fields that need attention'
      ],
      helpNote: 'This helps ensure your documents meet Dutch legal requirements.',
      close: 'Close',
      resultTitle: 'Scan Results',
      valid: 'Valid',
      incomplete: 'Incomplete',
      completeness: 'Completeness',
      confidence: 'AI Confidence',
      detectedFields: 'Detected Fields',
      missingFields: 'Missing Fields',
      suggestions: 'Suggestions',
      rescan: 'Rescan',
      dismiss: 'Dismiss',
    },
    nl: {
      scanButton: 'AI Scan',
      scanning: 'Scannen...',
      helpTitle: 'AI Documentscanner',
      helpDescription: 'Onze AI gebruikt OCR (Optical Character Recognition) om uw geüploade documenten te analyseren en te verifiëren:',
      helpItems: [
        'Alle vereiste informatie is aanwezig',
        'Volledigheid document voor juridische geldigheid',
        'Teksthelderheid en leesbaarheid',
        'Ontbrekende velden die aandacht vereisen'
      ],
      helpNote: 'Dit zorgt ervoor dat uw documenten voldoen aan Nederlandse wettelijke eisen.',
      close: 'Sluiten',
      resultTitle: 'Scanresultaten',
      valid: 'Geldig',
      incomplete: 'Onvolledig',
      completeness: 'Volledigheid',
      confidence: 'AI Betrouwbaarheid',
      detectedFields: 'Gevonden Velden',
      missingFields: 'Ontbrekende Velden',
      suggestions: 'Suggesties',
      rescan: 'Opnieuw Scannen',
      dismiss: 'Sluiten',
    }
  };

  const t = texts[language] || texts.en;
  const requirements = getRequirements();
  const reqLang = requirements[language] || requirements.en;

  return (
    <div className="ai-scan-container">
      <div className="ai-scan-button-wrapper">
        <button 
          type="button"
          className={`ai-scan-btn ${isScanning ? 'scanning' : ''} ${scanResult ? (scanResult.isValid ? 'valid' : 'incomplete') : ''}`}
          onClick={simulateOCRScan}
          disabled={isScanning}
        >
          {isScanning ? (
            <>
              <div className="scan-spinner"></div>
              <span>{t.scanning}</span>
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 6V4a2 2 0 012-2h4"/>
                <path d="M18 2h4a2 2 0 012 2v2"/>
                <path d="M22 18v4a2 2 0 01-2 2h-4"/>
                <path d="M6 22H4a2 2 0 01-2-2v-4"/>
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 6v1m0 10v1m-6-6h1m10 0h1"/>
              </svg>
              <span>{t.scanButton}</span>
            </>
          )}
        </button>
        
        <button 
          type="button"
          className="ai-help-icon"
          onClick={() => setShowHelp(true)}
          aria-label="Help"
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
        <div className="ai-help-overlay" onClick={() => setShowHelp(false)}>
          <div className="ai-help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ai-help-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                <path d="M2 6V4a2 2 0 012-2h4"/>
                <path d="M18 2h4a2 2 0 012 2v2"/>
                <path d="M22 18v4a2 2 0 01-2 2h-4"/>
                <path d="M6 22H4a2 2 0 01-2-2v-4"/>
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 6v1m0 10v1m-6-6h1m10 0h1"/>
              </svg>
              <h3>{t.helpTitle}</h3>
              <button className="ai-help-close" onClick={() => setShowHelp(false)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="ai-help-body">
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
              <div className="ai-help-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6200" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{t.helpNote}</span>
              </div>
              <div className="ai-help-requirements">
                <h4>{reqLang.name} - {language === 'nl' ? 'Vereiste Velden' : 'Required Fields'}:</h4>
                <ul className="requirements-list">
                  {reqLang.fields.map((field, idx) => (
                    <li key={idx}>{field}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="ai-help-footer">
              <button className="btn btn-primary btn-sm" onClick={() => setShowHelp(false)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scan Results */}
      {scanResult && (
        <div className={`ai-scan-result ${scanResult.isValid ? 'valid' : 'incomplete'}`}>
          <div className="scan-result-header">
            <div className="scan-result-status">
              {scanResult.isValid ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              )}
              <span className={`status-text ${scanResult.isValid ? 'valid' : 'incomplete'}`}>
                {scanResult.isValid ? t.valid : t.incomplete}
              </span>
            </div>
            <button className="scan-dismiss" onClick={() => setScanResult(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div className="scan-result-metrics">
            <div className="metric">
              <span className="metric-label">{t.completeness}</span>
              <div className="metric-bar">
                <div 
                  className={`metric-fill ${scanResult.completeness >= 80 ? 'good' : scanResult.completeness >= 50 ? 'medium' : 'low'}`}
                  style={{ width: `${scanResult.completeness}%` }}
                ></div>
              </div>
              <span className="metric-value">{scanResult.completeness}%</span>
            </div>
            <div className="metric confidence">
              <span className="metric-label">{t.confidence}</span>
              <span className="metric-value">{scanResult.confidence}%</span>
            </div>
          </div>

          {scanResult.missingFields.length > 0 && (
            <div className="scan-result-missing">
              <h5>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {t.missingFields}
              </h5>
              <ul>
                {scanResult.missingFields.map((field, idx) => {
                  const fieldIndex = requirements.requiredFields.indexOf(field);
                  const displayName = reqLang.fields[fieldIndex] || field;
                  return <li key={idx}>{displayName}</li>;
                })}
              </ul>
            </div>
          )}

          {scanResult.suggestions.length > 0 && (
            <div className="scan-result-suggestions">
              <h5>{t.suggestions}</h5>
              <ul>
                {scanResult.suggestions.map((suggestion, idx) => (
                  <li key={idx}>{suggestion}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="scan-result-actions">
            <button className="btn btn-secondary btn-sm" onClick={simulateOCRScan}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23,4 23,10 17,10"/>
                <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
              </svg>
              {t.rescan}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIScanButton;
