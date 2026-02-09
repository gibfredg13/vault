import React, { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useVault } from '../context/VaultContext';
import { useLanguage } from '../context/LanguageContext';
import Breadcrumb from '../components/shared/Breadcrumb';
import DigitalSigning from '../components/shared/DigitalSigning';
import VersionHistory from '../components/shared/VersionHistory';
import SecureShare from '../components/shared/SecureShare';
import AIScanButton from '../components/shared/AIScanButton';
import AIContractAnalyzer from '../components/shared/AIContractAnalyzer';
import { getLegalRequirements } from '../data/legalRequirements';
import './DocumentDetail.css';

// Document form templates
const documentTemplates = {
  // Legal Documents
  will: {
    fields: [
      { name: 'testatorName', label: 'Full Legal Name (Testator)', type: 'text', required: true },
      { name: 'dateCreated', label: 'Date Will Created', type: 'date', required: true },
      { name: 'attorneyName', label: 'Attorney Name', type: 'text' },
      { name: 'attorneyContact', label: 'Attorney Contact', type: 'text' },
      { name: 'executor', label: 'Executor Name', type: 'text', required: true },
      { name: 'executorContact', label: 'Executor Contact', type: 'text' },
      { name: 'alternateExecutor', label: 'Alternate Executor', type: 'text' },
      { name: 'locationOfOriginal', label: 'Location of Original Document', type: 'text', required: true },
      { name: 'additionalNotes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Your will is one of the most important documents in your estate plan. Keep the original in a secure location and ensure your executor knows where to find it.',
  },
  powerOfAttorney: {
    fields: [
      { name: 'principalName', label: 'Principal (Your Name)', type: 'text', required: true },
      { name: 'agentName', label: 'Agent Name', type: 'text', required: true },
      { name: 'agentContact', label: 'Agent Contact', type: 'text', required: true },
      { name: 'alternateAgent', label: 'Alternate Agent', type: 'text' },
      { name: 'scope', label: 'Scope of Authority', type: 'select', options: ['General', 'Limited', 'Durable', 'Springing'], required: true },
      { name: 'effectiveDate', label: 'Effective Date', type: 'date' },
      { name: 'expirationDate', label: 'Expiration Date (if applicable)', type: 'date' },
      { name: 'locationOfOriginal', label: 'Location of Original Document', type: 'text' },
      { name: 'additionalNotes', label: 'Additional Notes or Limitations', type: 'textarea' },
    ],
    guidance: 'A Power of Attorney allows someone you trust to make financial and legal decisions on your behalf if you become unable to do so.',
  },
  healthcarePOA: {
    fields: [
      { name: 'principalName', label: 'Your Full Legal Name', type: 'text', required: true },
      { name: 'agentName', label: 'Healthcare Agent Name', type: 'text', required: true },
      { name: 'agentRelation', label: 'Relationship to You', type: 'text' },
      { name: 'agentPhone', label: 'Agent Phone Number', type: 'tel', required: true },
      { name: 'agentEmail', label: 'Agent Email', type: 'email' },
      { name: 'alternateAgent', label: 'Alternate Agent Name', type: 'text' },
      { name: 'alternatePhone', label: 'Alternate Agent Phone', type: 'tel' },
      { name: 'primaryDoctor', label: 'Primary Physician Name', type: 'text' },
      { name: 'doctorPhone', label: 'Physician Phone', type: 'tel' },
      { name: 'additionalInstructions', label: 'Additional Instructions', type: 'textarea' },
    ],
    guidance: 'Your healthcare power of attorney designates someone to make medical decisions if you cannot communicate your wishes yourself.',
  },
  advanceDirective: {
    fields: [
      { name: 'fullName', label: 'Your Full Legal Name', type: 'text', required: true },
      { name: 'lifeSupportWishes', label: 'Life Support Preferences', type: 'select', options: ['Provide all treatment', 'Limited intervention', 'Comfort care only', 'Specify in notes'], required: true },
      { name: 'painManagement', label: 'Pain Management Preferences', type: 'select', options: ['Full pain relief', 'Limited medication', 'No preferences'] },
      { name: 'artificialNutrition', label: 'Artificial Nutrition/Hydration', type: 'select', options: ['Yes, provide', 'No, do not provide', 'Time-limited trial', 'Defer to agent'] },
      { name: 'cprPreferences', label: 'CPR Preferences', type: 'select', options: ['Attempt CPR', 'Do not attempt CPR (DNR)', 'Defer to agent'] },
      { name: 'spiritualPreferences', label: 'Spiritual/Religious Considerations', type: 'textarea' },
      { name: 'additionalWishes', label: 'Additional Wishes', type: 'textarea' },
    ],
    guidance: 'An advance directive (living will) documents your wishes for end-of-life medical care. Review this annually or after major health changes.',
  },
  childrenCare: {
    fields: [
      { name: 'childrenNames', label: 'Names and Ages of Children', type: 'textarea', required: true },
      { name: 'preferredGuardian', label: 'Preferred Guardian Name', type: 'text', required: true },
      { name: 'guardianContact', label: 'Guardian Contact Information', type: 'text', required: true },
      { name: 'alternateGuardian', label: 'Alternate Guardian', type: 'text' },
      { name: 'schoolInfo', label: 'Current Schools/Daycares', type: 'textarea' },
      { name: 'medicalNeeds', label: 'Medical Needs/Allergies', type: 'textarea' },
      { name: 'routines', label: 'Daily Routines & Preferences', type: 'textarea' },
      { name: 'values', label: 'Values & Upbringing Wishes', type: 'textarea' },
      { name: 'financialProvisions', label: 'Financial Provisions for Care', type: 'textarea' },
    ],
    guidance: 'Document your wishes for your children\'s care to provide clarity and security for them and their potential guardians.',
  },
  petCare: {
    fields: [
      { name: 'petInfo', label: 'Pet Name(s), Species, and Age(s)', type: 'textarea', required: true },
      { name: 'preferredCaretaker', label: 'Preferred Caretaker Name', type: 'text', required: true },
      { name: 'caretakerContact', label: 'Caretaker Contact', type: 'text', required: true },
      { name: 'alternateCaretaker', label: 'Alternate Caretaker', type: 'text' },
      { name: 'vetInfo', label: 'Veterinarian Name & Contact', type: 'text' },
      { name: 'medicalNeeds', label: 'Medical Needs/Medications', type: 'textarea' },
      { name: 'dietaryNeeds', label: 'Dietary Needs & Preferences', type: 'textarea' },
      { name: 'careInstructions', label: 'Care Instructions', type: 'textarea' },
      { name: 'financialProvisions', label: 'Financial Provisions for Pet Care', type: 'textarea' },
    ],
    guidance: 'Ensure your beloved pets are cared for by documenting their needs and designating a trusted caretaker.',
  },
  beneficiaryDesignations: {
    fields: [
      { name: 'accountType', label: 'Account/Asset Type', type: 'text', required: true },
      { name: 'institution', label: 'Institution/Company', type: 'text', required: true },
      { name: 'accountNumber', label: 'Account Number (last 4 digits)', type: 'text' },
      { name: 'primaryBeneficiary', label: 'Primary Beneficiary Name', type: 'text', required: true },
      { name: 'primaryPercentage', label: 'Primary Beneficiary Percentage', type: 'text' },
      { name: 'contingentBeneficiary', label: 'Contingent Beneficiary', type: 'text' },
      { name: 'contingentPercentage', label: 'Contingent Percentage', type: 'text' },
      { name: 'lastUpdated', label: 'Date Last Reviewed', type: 'date' },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Beneficiary designations override your will for certain accounts. Review these annually and after major life events.',
  },
  birthCertificate: {
    fields: [
      { name: 'fullName', label: 'Full Name on Certificate', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
      { name: 'placeOfBirth', label: 'Place of Birth', type: 'text', required: true },
      { name: 'certificateNumber', label: 'Certificate Number', type: 'text' },
      { name: 'parentNames', label: 'Parent Names on Certificate', type: 'textarea' },
      { name: 'locationOfOriginal', label: 'Location of Original', type: 'text' },
      { name: 'copiesLocation', label: 'Location of Copies', type: 'text' },
    ],
    guidance: 'Your birth certificate is a foundational identity document. Keep the original secure and know where to obtain certified copies.',
  },
  marriageCertificate: {
    fields: [
      { name: 'spouse1Name', label: 'Spouse 1 Full Name', type: 'text', required: true },
      { name: 'spouse2Name', label: 'Spouse 2 Full Name', type: 'text', required: true },
      { name: 'dateOfMarriage', label: 'Date of Marriage', type: 'date', required: true },
      { name: 'placeOfMarriage', label: 'Place of Marriage', type: 'text', required: true },
      { name: 'certificateNumber', label: 'Certificate Number', type: 'text' },
      { name: 'locationOfOriginal', label: 'Location of Original', type: 'text' },
      { name: 'issuingAuthority', label: 'Issuing Authority', type: 'text' },
    ],
    guidance: 'Your marriage certificate may be needed for name changes, insurance, and benefits claims.',
  },
  divorceDecree: {
    fields: [
      { name: 'yourName', label: 'Your Full Name', type: 'text', required: true },
      { name: 'formerSpouseName', label: 'Former Spouse Name', type: 'text', required: true },
      { name: 'dateOfDivorce', label: 'Date of Divorce', type: 'date', required: true },
      { name: 'court', label: 'Court/Jurisdiction', type: 'text', required: true },
      { name: 'caseNumber', label: 'Case Number', type: 'text' },
      { name: 'locationOfOriginal', label: 'Location of Original', type: 'text' },
      { name: 'keyTerms', label: 'Key Terms/Provisions', type: 'textarea' },
    ],
    guidance: 'Your divorce decree is needed for name changes, remarriage, and may affect beneficiary designations.',
  },
  passport: {
    fields: [
      { name: 'fullName', label: 'Full Name as on Passport', type: 'text', required: true },
      { name: 'passportNumber', label: 'Passport Number', type: 'text', required: true },
      { name: 'nationality', label: 'Nationality', type: 'text', required: true },
      { name: 'dateOfIssue', label: 'Date of Issue', type: 'date', required: true },
      { name: 'dateOfExpiry', label: 'Date of Expiry', type: 'date', required: true },
      { name: 'issuingAuthority', label: 'Issuing Authority', type: 'text' },
      { name: 'locationStored', label: 'Location Where Stored', type: 'text' },
    ],
    guidance: 'Keep your passport in a secure location and note when it expires to allow time for renewal before travel.',
  },
  dutchId: {
    fields: [
      { name: 'fullName', label: 'Full Name (Volledige naam)', type: 'text', required: true },
      { name: 'documentNumber', label: 'Document Number (Documentnummer)', type: 'text', required: true },
      { name: 'bsn', label: 'BSN (Burgerservicenummer)', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth (Geboortedatum)', type: 'date', required: true },
      { name: 'placeOfBirth', label: 'Place of Birth (Geboorteplaats)', type: 'text', required: true },
      { name: 'nationality', label: 'Nationality (Nationaliteit)', type: 'text', required: true },
      { name: 'dateOfIssue', label: 'Date of Issue (Afgiftedatum)', type: 'date', required: true },
      { name: 'dateOfExpiry', label: 'Date of Expiry (Vervaldatum)', type: 'date', required: true },
      { name: 'issuingAuthority', label: 'Issuing Municipality (Gemeente van afgifte)', type: 'text' },
      { name: 'locationStored', label: 'Location Where Stored', type: 'text' },
      { name: 'eidasVerified', label: 'eIDAS Verified', type: 'checkbox' },
    ],
    guidance: 'Your Dutch ID card (Identiteitskaart) is valid for travel within the EU/EEA. It can be linked to your European Digital Identity Wallet for eIDAS-compliant verification.',
    eidasEnabled: true,
  },
  bsnVerification: {
    fields: [
      { name: 'fullName', label: 'Full Name (Volledige naam)', type: 'text', required: true },
      { name: 'bsn', label: 'BSN (Burgerservicenummer)', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth (Geboortedatum)', type: 'date', required: true },
      { name: 'verificationDate', label: 'Date of Verification', type: 'date' },
      { name: 'verificationSource', label: 'Verification Source', type: 'select', options: ['DigiD', 'Municipality', 'RvIG', 'Other'] },
      { name: 'eidasLevel', label: 'eIDAS Assurance Level', type: 'select', options: ['High', 'Substantial', 'Low'] },
    ],
    guidance: 'Your BSN (Burgerservicenummer) is your unique citizen service number in the Netherlands. This verification can be imported from DigiD via the eIDAS wallet.',
    eidasEnabled: true,
  },
  licenses: {
    fields: [
      { name: 'licenseType', label: 'Type of License/Permit', type: 'text', required: true },
      { name: 'licenseNumber', label: 'License Number', type: 'text', required: true },
      { name: 'issuingAuthority', label: 'Issuing Authority', type: 'text', required: true },
      { name: 'dateOfIssue', label: 'Date of Issue', type: 'date' },
      { name: 'dateOfExpiry', label: 'Date of Expiry', type: 'date' },
      { name: 'restrictions', label: 'Any Restrictions/Endorsements', type: 'textarea' },
      { name: 'locationStored', label: 'Location Where Stored', type: 'text' },
    ],
    guidance: 'Keep track of all licenses and permits including driver\'s license, professional licenses, and special permits.',
  },
  citizenshipPapers: {
    fields: [
      { name: 'fullName', label: 'Full Legal Name', type: 'text', required: true },
      { name: 'documentType', label: 'Document Type', type: 'select', options: ['Naturalization Certificate', 'Certificate of Citizenship', 'Citizenship Card', 'Other'], required: true },
      { name: 'documentNumber', label: 'Document Number', type: 'text', required: true },
      { name: 'dateOfIssue', label: 'Date of Issue', type: 'date' },
      { name: 'countryOfCitizenship', label: 'Country of Citizenship', type: 'text', required: true },
      { name: 'locationOfOriginal', label: 'Location of Original', type: 'text' },
    ],
    guidance: 'Citizenship documents are irreplaceable or difficult to replace. Keep originals in a secure, fireproof location.',
  },
  employmentContracts: {
    fields: [
      { name: 'employeeName', label: 'Employee Full Name', type: 'text', required: true },
      { name: 'employerName', label: 'Employer/Company Name', type: 'text', required: true },
      { name: 'jobTitle', label: 'Job Title/Position', type: 'text', required: true },
      { name: 'contractType', label: 'Contract Type', type: 'select', options: ['Permanent (Vast contract)', 'Fixed-term (Tijdelijk contract)', 'Zero-hours (Nulurencontract)', 'Freelance/ZZP', 'Internship (Stage)', 'Apprenticeship (Leerwerktraject)', 'Other'], required: true },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date (if applicable)', type: 'date' },
      { name: 'workingHours', label: 'Working Hours per Week', type: 'text' },
      { name: 'salary', label: 'Gross Salary', type: 'text' },
      { name: 'salaryPeriod', label: 'Salary Period', type: 'select', options: ['Monthly', 'Annually', 'Hourly', 'Weekly'] },
      { name: 'probationPeriod', label: 'Probation Period', type: 'text' },
      { name: 'noticePeriod', label: 'Notice Period', type: 'text' },
      { name: 'collectiveAgreement', label: 'Collective Labour Agreement (CAO)', type: 'text' },
      { name: 'pensionScheme', label: 'Pension Scheme', type: 'text' },
      { name: 'holidayDays', label: 'Holiday Days per Year', type: 'text' },
      { name: 'workLocation', label: 'Work Location', type: 'text' },
      { name: 'hrContact', label: 'HR Contact Person', type: 'text' },
      { name: 'hrEmail', label: 'HR Email', type: 'email' },
      { name: 'nonCompeteClause', label: 'Non-Compete Clause?', type: 'select', options: ['Yes', 'No', 'Not Sure'] },
      { name: 'specialTerms', label: 'Special Terms/Conditions', type: 'textarea' },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Keep copies of all employment contracts. Under Dutch law (Article 7:655 BW), employers must provide written confirmation of key employment terms. These documents are essential for pension records, tax purposes, and potential labour disputes.',
  },
  medicalRecords: {
    fields: [
      { name: 'fullName', label: 'Full Legal Name', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
      { name: 'bloodType', label: 'Blood Type', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'] },
      { name: 'allergies', label: 'Known Allergies', type: 'textarea' },
      { name: 'currentMedications', label: 'Current Medications', type: 'textarea' },
      { name: 'chronicConditions', label: 'Chronic Conditions', type: 'textarea' },
      { name: 'surgeries', label: 'Past Surgeries/Procedures', type: 'textarea' },
      { name: 'primaryDoctor', label: 'Primary Care Physician', type: 'text' },
      { name: 'doctorContact', label: 'Physician Contact', type: 'text' },
      { name: 'insuranceInfo', label: 'Health Insurance Information', type: 'textarea' },
    ],
    guidance: 'Having a summary of your medical history can be crucial in emergencies and helpful for your healthcare proxy.',
  },
  medicalPrescriptions: {
    fields: [
      { name: 'patientName', label: 'Patient Full Name', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
      { name: 'medicationName', label: 'Medication Name', type: 'text', required: true },
      { name: 'genericName', label: 'Generic Name (if applicable)', type: 'text' },
      { name: 'dosage', label: 'Dosage/Strength', type: 'text', required: true },
      { name: 'frequency', label: 'Frequency', type: 'select', options: ['Once daily', 'Twice daily', 'Three times daily', 'Four times daily', 'As needed', 'Weekly', 'Monthly', 'Other'], required: true },
      { name: 'prescribingDoctor', label: 'Prescribing Doctor', type: 'text', required: true },
      { name: 'doctorContact', label: 'Doctor Contact/Phone', type: 'text' },
      { name: 'pharmacy', label: 'Pharmacy Name', type: 'text' },
      { name: 'pharmacyContact', label: 'Pharmacy Contact/Phone', type: 'text' },
      { name: 'prescriptionNumber', label: 'Prescription/Rx Number', type: 'text' },
      { name: 'dateIssued', label: 'Date Issued', type: 'date' },
      { name: 'expiryDate', label: 'Prescription Expiry Date', type: 'date' },
      { name: 'refillsRemaining', label: 'Refills Remaining', type: 'text' },
      { name: 'purpose', label: 'Purpose/Condition Treated', type: 'textarea' },
      { name: 'sideEffects', label: 'Known Side Effects', type: 'textarea' },
      { name: 'interactions', label: 'Drug Interactions to Avoid', type: 'textarea' },
      { name: 'specialInstructions', label: 'Special Instructions', type: 'textarea' },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Keep a complete record of all your prescriptions and medications. This helps ensure continuity of care and prevents dangerous drug interactions. Upload copies of your prescription labels or doctor\'s prescriptions.',
  },
  funeralPreferences: {
    fields: [
      { name: 'fullName', label: 'Your Full Name', type: 'text', required: true },
      { name: 'serviceType', label: 'Type of Service Preferred', type: 'select', options: ['Traditional funeral', 'Memorial service', 'Celebration of life', 'Private/family only', 'No service'], required: true },
      { name: 'dispositionPreference', label: 'Body Disposition', type: 'select', options: ['Traditional burial', 'Cremation', 'Green burial', 'Donation to science', 'Other'], required: true },
      { name: 'locationPreferences', label: 'Location Preferences', type: 'textarea' },
      { name: 'religiousPreferences', label: 'Religious/Spiritual Preferences', type: 'textarea' },
      { name: 'musicSelections', label: 'Music Selections', type: 'textarea' },
      { name: 'readingsPoems', label: 'Readings/Poems', type: 'textarea' },
      { name: 'specialRequests', label: 'Special Requests', type: 'textarea' },
      { name: 'prepaidArrangements', label: 'Prepaid Arrangements (if any)', type: 'textarea' },
    ],
    guidance: 'Documenting your funeral preferences relieves your loved ones of difficult decisions during a challenging time.',
  },
  organDonation: {
    fields: [
      { name: 'fullName', label: 'Your Full Name', type: 'text', required: true },
      { name: 'donationWish', label: 'Organ Donation Preference', type: 'select', options: ['Donate all organs and tissues', 'Donate specific organs only', 'Do not donate', 'Defer to family'], required: true },
      { name: 'specificOrgans', label: 'Specific Organs/Tissues (if applicable)', type: 'textarea' },
      { name: 'registeredDonor', label: 'Registered with Organ Donor Registry?', type: 'select', options: ['Yes', 'No', 'Not sure'] },
      { name: 'onDriversLicense', label: 'Indicated on Driver\'s License?', type: 'select', options: ['Yes', 'No'] },
      { name: 'additionalWishes', label: 'Additional Wishes', type: 'textarea' },
    ],
    guidance: 'Make your organ donation wishes clear so your family can honor them. Register with your national organ donor registry.',
  },
  obituary: {
    fields: [
      { name: 'fullName', label: 'Full Legal Name', type: 'text', required: true },
      { name: 'nickname', label: 'Nickname/Preferred Name', type: 'text' },
      { name: 'biography', label: 'Life Biography/Story', type: 'textarea', required: true },
      { name: 'achievements', label: 'Key Achievements', type: 'textarea' },
      { name: 'familyInfo', label: 'Family Information', type: 'textarea' },
      { name: 'organizations', label: 'Organizations/Affiliations', type: 'textarea' },
      { name: 'charitiesForDonations', label: 'Charities for Memorial Donations', type: 'textarea' },
      { name: 'photoInstructions', label: 'Photo Preferences', type: 'textarea' },
    ],
    guidance: 'Writing or outlining your own obituary ensures your life story is told the way you want it to be.',
  },
  livingTrust: {
    fields: [
      { name: 'trustName', label: 'Name of Trust', type: 'text', required: true },
      { name: 'trustorName', label: 'Trustor/Grantor Name', type: 'text', required: true },
      { name: 'trusteeName', label: 'Trustee Name', type: 'text', required: true },
      { name: 'successorTrustee', label: 'Successor Trustee', type: 'text' },
      { name: 'dateCreated', label: 'Date Created', type: 'date', required: true },
      { name: 'assetsInTrust', label: 'Major Assets in Trust', type: 'textarea' },
      { name: 'attorneyName', label: 'Attorney Name', type: 'text' },
      { name: 'attorneyContact', label: 'Attorney Contact', type: 'text' },
      { name: 'locationOfOriginal', label: 'Location of Trust Document', type: 'text' },
    ],
    guidance: 'A living trust can help your assets avoid probate and provide for seamless management if you become incapacitated.',
  },
  bequeathments: {
    fields: [
      { name: 'itemDescription', label: 'Item/Asset Description', type: 'textarea', required: true },
      { name: 'estimatedValue', label: 'Estimated Value', type: 'text' },
      { name: 'recipientName', label: 'Intended Recipient', type: 'text', required: true },
      { name: 'recipientContact', label: 'Recipient Contact Information', type: 'text' },
      { name: 'specialInstructions', label: 'Special Instructions', type: 'textarea' },
      { name: 'location', label: 'Current Location of Item', type: 'text' },
    ],
    guidance: 'Document specific items you want to leave to specific people. This helps avoid confusion and family conflict.',
  },
  conditionalGifts: {
    fields: [
      { name: 'donorName', label: 'Donor Name (Schenker)', type: 'text', required: true },
      { name: 'donorBSN', label: 'Donor BSN', type: 'text' },
      { name: 'recipientName', label: 'Recipient Name (Begiftigde)', type: 'text', required: true },
      { name: 'recipientBSN', label: 'Recipient BSN', type: 'text' },
      { name: 'recipientRelation', label: 'Relationship to Donor', type: 'select', options: ['Spouse/Partner', 'Child', 'Grandchild', 'Parent', 'Sibling', 'Other Family', 'Non-Family'], required: true },
      { name: 'giftType', label: 'Type of Gift', type: 'select', options: ['Money (Geld)', 'Real Estate (Onroerend goed)', 'Business Assets (Ondernemingsvermogen)', 'Securities (Effecten)', 'Art/Collectibles', 'Vehicle', 'Other Property'], required: true },
      { name: 'giftDescription', label: 'Gift Description', type: 'textarea', required: true },
      { name: 'giftValue', label: 'Gift Value (€)', type: 'text', required: true },
      { name: 'giftDate', label: 'Date of Gift', type: 'date', required: true },
      { name: 'conditionType', label: 'Type of Condition', type: 'select', options: ['Ontbindende voorwaarde (Resolutive)', 'Opschortende voorwaarde (Suspensive)', 'Uitsluitingsclausule (Exclusion)', 'Inkorting voorbehoud', 'Fideï-commis (Fideicommissum)', 'Vruchtgebruik (Usufruct)', 'Herroepelijke schenking (Revocable)'], required: true },
      { name: 'conditionDescription', label: 'Condition Details', type: 'textarea', required: true },
      { name: 'conditionDuration', label: 'Condition Duration/Expiry', type: 'text' },
      { name: 'uitsluitingsclausule', label: 'Exclusion Clause (Uitsluitingsclausule)?', type: 'select', options: ['Yes - Soft (zachte)', 'Yes - Hard (harde)', 'No'], required: true },
      { name: 'exclusionNote', label: 'Exclusion Clause Details', type: 'textarea' },
      { name: 'notaryName', label: 'Notary Name', type: 'text' },
      { name: 'notaryContact', label: 'Notary Contact', type: 'text' },
      { name: 'notarialDeed', label: 'Notarial Deed Required?', type: 'select', options: ['Yes - completed', 'Yes - pending', 'No - not required', 'Unknown'] },
      { name: 'deedNumber', label: 'Deed/Act Number', type: 'text' },
      { name: 'taxExemption', label: 'Tax Exemption Used', type: 'select', options: ['Annual exemption (Jaarlijkse vrijstelling)', 'One-time enhanced (Jubelschenking)', 'Business succession (BOR)', 'None', 'Other'] },
      { name: 'taxExemptionAmount', label: 'Exemption Amount (€)', type: 'text' },
      { name: 'schenkbelasting', label: 'Gift Tax Paid (Schenkbelasting)', type: 'text' },
      { name: 'taxFiledYear', label: 'Tax Declaration Year', type: 'text' },
      { name: 'revokeConditions', label: 'Revocation Conditions (Herroeping)', type: 'textarea' },
      { name: 'witnesses', label: 'Witnesses (if applicable)', type: 'textarea' },
      { name: 'documentLocation', label: 'Location of Documents', type: 'text' },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Under Dutch law, conditional gifts (schenkingen met voorwaarden) allow you to attach conditions to donations. Common conditions include: Uitsluitingsclausule (preventing gift from going to recipient\'s spouse in divorce), Fideï-commis (obligation to pass to next generation), and Vruchtgebruik (usufruct rights). Gifts over €2,658 per year (2024) may require tax declaration. Notarial deed required for real estate gifts.',
  },
  // Financial Documents
  lifeInsurance: {
    fields: [
      { name: 'company', label: 'Insurance Company', type: 'text', required: true },
      { name: 'policyNumber', label: 'Policy Number', type: 'text', required: true },
      { name: 'policyType', label: 'Type of Policy', type: 'select', options: ['Term Life', 'Whole Life', 'Universal Life', 'Variable Life', 'Other'], required: true },
      { name: 'faceValue', label: 'Face Value/Death Benefit', type: 'text', required: true },
      { name: 'premiumAmount', label: 'Premium Amount', type: 'text' },
      { name: 'premiumFrequency', label: 'Premium Frequency', type: 'select', options: ['Monthly', 'Quarterly', 'Semi-annually', 'Annually', 'Paid up'] },
      { name: 'beneficiaryPrimary', label: 'Primary Beneficiary', type: 'text', required: true },
      { name: 'beneficiaryContingent', label: 'Contingent Beneficiary', type: 'text' },
      { name: 'agentName', label: 'Agent/Advisor Name', type: 'text' },
      { name: 'agentContact', label: 'Agent Contact', type: 'text' },
      { name: 'companyPhone', label: 'Company Claims Phone', type: 'tel' },
    ],
    guidance: 'Ensure your beneficiaries know about your life insurance policies and how to file a claim.',
  },
  annuityContracts: {
    fields: [
      { name: 'company', label: 'Annuity Company', type: 'text', required: true },
      { name: 'contractNumber', label: 'Contract Number', type: 'text', required: true },
      { name: 'annuityType', label: 'Type of Annuity', type: 'select', options: ['Fixed', 'Variable', 'Indexed', 'Immediate', 'Deferred'], required: true },
      { name: 'currentValue', label: 'Current Value', type: 'text' },
      { name: 'beneficiary', label: 'Beneficiary', type: 'text', required: true },
      { name: 'agentContact', label: 'Agent/Advisor Contact', type: 'text' },
      { name: 'payoutStatus', label: 'Payout Status', type: 'select', options: ['Accumulation phase', 'Payout phase'] },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Annuities have specific beneficiary designations and may have surrender charges. Document all details.',
  },
  retirementAccounts: {
    fields: [
      { name: 'accountType', label: 'Account Type', type: 'select', options: ['401(k)', '403(b)', 'IRA', 'Roth IRA', 'SEP-IRA', 'SIMPLE IRA', 'Pension', 'Other'], required: true },
      { name: 'institution', label: 'Financial Institution', type: 'text', required: true },
      { name: 'accountNumber', label: 'Account Number (last 4)', type: 'text' },
      { name: 'currentBalance', label: 'Approximate Current Balance', type: 'text' },
      { name: 'beneficiaryPrimary', label: 'Primary Beneficiary', type: 'text', required: true },
      { name: 'beneficiaryContingent', label: 'Contingent Beneficiary', type: 'text' },
      { name: 'employerPlan', label: 'Employer (if workplace plan)', type: 'text' },
      { name: 'advisorContact', label: 'Advisor Contact', type: 'text' },
      { name: 'onlineAccess', label: 'Online Access Information', type: 'textarea' },
    ],
    guidance: 'Retirement account beneficiary designations override your will. Review these annually.',
  },
  investmentAccounts: {
    fields: [
      { name: 'institution', label: 'Financial Institution', type: 'text', required: true },
      { name: 'accountType', label: 'Account Type', type: 'select', options: ['Brokerage', 'Mutual Fund', 'Stocks', 'Bonds', 'ETFs', 'Other'], required: true },
      { name: 'accountNumber', label: 'Account Number (last 4)', type: 'text' },
      { name: 'currentValue', label: 'Approximate Current Value', type: 'text' },
      { name: 'registrationType', label: 'Registration Type', type: 'select', options: ['Individual', 'Joint', 'TOD (Transfer on Death)', 'Trust'] },
      { name: 'beneficiary', label: 'Beneficiary/Joint Owner', type: 'text' },
      { name: 'advisorName', label: 'Advisor Name', type: 'text' },
      { name: 'advisorContact', label: 'Advisor Contact', type: 'text' },
    ],
    guidance: 'Document all investment accounts including brokerage accounts, individual stocks, and mutual funds.',
  },
  bankAccounts: {
    fields: [
      { name: 'bankName', label: 'Bank Name', type: 'text', required: true },
      { name: 'accountType', label: 'Account Type', type: 'select', options: ['Checking', 'Savings', 'Money Market', 'CD', 'Other'], required: true },
      { name: 'accountNumber', label: 'Account Number (last 4)', type: 'text', required: true },
      { name: 'routingNumber', label: 'Routing Number', type: 'text' },
      { name: 'accountOwnership', label: 'Ownership Type', type: 'select', options: ['Individual', 'Joint', 'POD (Payable on Death)', 'Trust'] },
      { name: 'jointOwner', label: 'Joint Owner/Beneficiary', type: 'text' },
      { name: 'branchLocation', label: 'Primary Branch Location', type: 'text' },
      { name: 'onlineAccess', label: 'Online Banking Setup?', type: 'select', options: ['Yes', 'No'] },
    ],
    guidance: 'Include all bank accounts. Consider adding POD (Payable on Death) beneficiaries to avoid probate.',
  },
  creditCards: {
    fields: [
      { name: 'issuer', label: 'Card Issuer', type: 'text', required: true },
      { name: 'cardType', label: 'Card Type', type: 'text', required: true },
      { name: 'lastFourDigits', label: 'Last 4 Digits', type: 'text', required: true },
      { name: 'creditLimit', label: 'Credit Limit', type: 'text' },
      { name: 'authorizedUsers', label: 'Authorized Users', type: 'text' },
      { name: 'autoPayments', label: 'Automatic Payments Set Up', type: 'textarea' },
      { name: 'rewardProgram', label: 'Rewards Program', type: 'text' },
      { name: 'customerService', label: 'Customer Service Number', type: 'tel' },
    ],
    guidance: 'Document your credit cards so your executor can close accounts and settle any balances.',
  },
  loanDocuments: {
    fields: [
      { name: 'lender', label: 'Lender Name', type: 'text', required: true },
      { name: 'loanType', label: 'Type of Loan', type: 'select', options: ['Mortgage', 'Auto Loan', 'Personal Loan', 'Student Loan', 'HELOC', 'Other'], required: true },
      { name: 'accountNumber', label: 'Account/Loan Number', type: 'text', required: true },
      { name: 'originalAmount', label: 'Original Loan Amount', type: 'text' },
      { name: 'currentBalance', label: 'Approximate Current Balance', type: 'text' },
      { name: 'monthlyPayment', label: 'Monthly Payment', type: 'text' },
      { name: 'interestRate', label: 'Interest Rate', type: 'text' },
      { name: 'maturityDate', label: 'Maturity Date', type: 'date' },
      { name: 'collateral', label: 'Collateral (if secured)', type: 'text' },
      { name: 'autopay', label: 'Auto-Pay Set Up?', type: 'select', options: ['Yes', 'No'] },
    ],
    guidance: 'Document all loans so your executor can continue payments or settle debts properly.',
  },
  propertyDeeds: {
    fields: [
      { name: 'propertyAddress', label: 'Property Address', type: 'textarea', required: true },
      { name: 'propertyType', label: 'Property Type', type: 'select', options: ['Primary Residence', 'Vacation Home', 'Investment Property', 'Land', 'Commercial'], required: true },
      { name: 'ownershipType', label: 'Ownership Type', type: 'select', options: ['Sole Ownership', 'Joint Tenants', 'Tenants in Common', 'Community Property', 'Trust'], required: true },
      { name: 'coOwners', label: 'Co-Owners', type: 'text' },
      { name: 'purchaseDate', label: 'Date Purchased', type: 'date' },
      { name: 'purchasePrice', label: 'Purchase Price', type: 'text' },
      { name: 'currentValue', label: 'Estimated Current Value', type: 'text' },
      { name: 'mortgageInfo', label: 'Mortgage Information', type: 'textarea' },
      { name: 'deedLocation', label: 'Location of Deed', type: 'text' },
    ],
    guidance: 'Property ownership type affects how it transfers at death. Consider consulting an estate attorney.',
  },
  rentalAgreements: {
    fields: [
      { name: 'tenantName', label: 'Tenant Full Name (Huurder)', type: 'text', required: true },
      { name: 'landlordName', label: 'Landlord Name (Verhuurder)', type: 'text', required: true },
      { name: 'landlordContact', label: 'Landlord Contact/Phone', type: 'text', required: true },
      { name: 'landlordEmail', label: 'Landlord Email', type: 'email' },
      { name: 'propertyAddress', label: 'Property Address (Adres)', type: 'textarea', required: true },
      { name: 'propertyType', label: 'Property Type', type: 'select', options: ['Zelfstandige woning (Independent)', 'Onzelfstandige woning (Room/Shared)', 'Sociale huurwoning (Social housing)', 'Vrije sector (Free sector)', 'Anti-kraak (Anti-squat)'], required: true },
      { name: 'contractType', label: 'Contract Type', type: 'select', options: ['Onbepaalde tijd (Indefinite)', 'Bepaalde tijd (Fixed-term)', 'Tijdelijk contract max 2 jaar', 'Hospitahuur (Live-in landlord)', 'Onderhuur (Sublease)'], required: true },
      { name: 'startDate', label: 'Lease Start Date (Ingangsdatum)', type: 'date', required: true },
      { name: 'endDate', label: 'End Date (if fixed-term)', type: 'date' },
      { name: 'monthlyRent', label: 'Monthly Rent (Kale huur)', type: 'text', required: true },
      { name: 'serviceKosten', label: 'Service Costs (Servicekosten)', type: 'text' },
      { name: 'totalRent', label: 'Total Monthly Payment', type: 'text' },
      { name: 'securityDeposit', label: 'Security Deposit (Waarborgsom)', type: 'text' },
      { name: 'depositReturned', label: 'Deposit Returned?', type: 'select', options: ['Not yet', 'Yes - Full amount', 'Yes - Partial', 'Dispute'] },
      { name: 'noticePeriod', label: 'Notice Period (Opzegtermijn)', type: 'select', options: ['1 month (tenant)', '1 month', '3 months', '6 months', 'Other'] },
      { name: 'paymentDueDate', label: 'Rent Due Date', type: 'text' },
      { name: 'paymentMethod', label: 'Payment Method', type: 'select', options: ['Bank transfer (IBAN)', 'Direct debit (Automatische incasso)', 'Cash', 'Other'] },
      { name: 'pointsSystem', label: 'WWS Points (Woningwaarderingsstelsel)', type: 'text' },
      { name: 'maxRentPoints', label: 'Maximum Rent Based on Points', type: 'text' },
      { name: 'huurtoeslagEligible', label: 'Huurtoeslag Eligible?', type: 'select', options: ['Yes', 'No', 'Unknown'] },
      { name: 'diplomatClause', label: 'Diplomat Clause (Diplomatenclausule)?', type: 'select', options: ['Yes', 'No'] },
      { name: 'breakClause', label: 'Break Clause?', type: 'select', options: ['Yes', 'No'] },
      { name: 'petsAllowed', label: 'Pets Allowed?', type: 'select', options: ['Yes', 'No', 'With permission'] },
      { name: 'sublettingAllowed', label: 'Subletting Allowed?', type: 'select', options: ['Yes', 'No', 'With permission'] },
      { name: 'registrationAllowed', label: 'Municipal Registration (Inschrijving) Allowed?', type: 'select', options: ['Yes', 'No'] },
      { name: 'inventoryIncluded', label: 'Inventory/Furniture Included?', type: 'select', options: ['Yes - with list', 'Partially', 'No - unfurnished'] },
      { name: 'maintenanceResponsibility', label: 'Major Maintenance Responsibility', type: 'select', options: ['Landlord (correct)', 'Tenant (check legality)', 'Shared'] },
      { name: 'specialClauses', label: 'Special Clauses/Conditions', type: 'textarea' },
      { name: 'huurcommissieCase', label: 'Huurcommissie Case Filed?', type: 'select', options: ['No', 'Yes - pending', 'Yes - resolved'] },
      { name: 'contractLocation', label: 'Location of Contract Document', type: 'text' },
      { name: 'notes', label: 'Additional Notes', type: 'textarea' },
    ],
    guidance: 'Dutch rental law (huurrecht) provides strong tenant protection. Key points: Security deposit max 2 months rent (since July 2023), landlords need 3-6 months notice, rent increases are regulated. Upload your contract for AI analysis to check for potentially illegal clauses. Use the Huurcommissie for disputes.',
  },
  vehicleTitles: {
    fields: [
      { name: 'vehicleType', label: 'Vehicle Type', type: 'select', options: ['Car', 'Truck', 'SUV', 'Motorcycle', 'RV', 'Boat', 'Other'], required: true },
      { name: 'make', label: 'Make', type: 'text', required: true },
      { name: 'model', label: 'Model', type: 'text', required: true },
      { name: 'year', label: 'Year', type: 'text', required: true },
      { name: 'vin', label: 'VIN', type: 'text', required: true },
      { name: 'ownershipType', label: 'Ownership', type: 'select', options: ['Owned', 'Financed', 'Leased'] },
      { name: 'lienholder', label: 'Lienholder (if financed)', type: 'text' },
      { name: 'titleLocation', label: 'Location of Title', type: 'text' },
      { name: 'estimatedValue', label: 'Estimated Value', type: 'text' },
    ],
    guidance: 'Keep vehicle titles in a secure location. Note any liens that must be satisfied.',
  },
  warranties: {
    fields: [
      { name: 'productName', label: 'Product Name', type: 'text', required: true },
      { name: 'manufacturer', label: 'Manufacturer', type: 'text', required: true },
      { name: 'purchaseDate', label: 'Purchase Date', type: 'date', required: true },
      { name: 'warrantyExpires', label: 'Warranty Expiration', type: 'date' },
      { name: 'warrantyType', label: 'Warranty Type', type: 'select', options: ['Manufacturer', 'Extended', 'Lifetime'] },
      { name: 'serialNumber', label: 'Serial Number', type: 'text' },
      { name: 'purchaseLocation', label: 'Place of Purchase', type: 'text' },
      { name: 'receiptLocation', label: 'Receipt Location', type: 'text' },
      { name: 'claimPhone', label: 'Warranty Claim Phone', type: 'tel' },
    ],
    guidance: 'Keep track of warranties for major purchases. This helps with replacements and resale value.',
  },
  digitalReceipts: {
    fields: [
      { name: 'itemDescription', label: 'Item/Service Description', type: 'text', required: true },
      { name: 'vendor', label: 'Vendor/Retailer', type: 'text', required: true },
      { name: 'purchaseDate', label: 'Purchase Date', type: 'date', required: true },
      { name: 'amount', label: 'Amount', type: 'text', required: true },
      { name: 'paymentMethod', label: 'Payment Method', type: 'text' },
      { name: 'orderNumber', label: 'Order/Confirmation Number', type: 'text' },
      { name: 'category', label: 'Category', type: 'select', options: ['Electronics', 'Appliances', 'Furniture', 'Services', 'Software', 'Other'] },
      { name: 'notes', label: 'Notes', type: 'textarea' },
    ],
    guidance: 'Store receipts for major purchases, especially for items that may need warranty service or for tax purposes.',
  },
  // Digital Assets
  onlineAccounts: {
    fields: [
      { name: 'serviceName', label: 'Service/Website Name', type: 'text', required: true },
      { name: 'websiteUrl', label: 'Website URL', type: 'text' },
      { name: 'username', label: 'Username/Email', type: 'text', required: true },
      { name: 'accountType', label: 'Account Type', type: 'select', options: ['Shopping', 'Streaming', 'Utility', 'Government', 'Professional', 'Other'] },
      { name: 'recoveryEmail', label: 'Recovery Email', type: 'email' },
      { name: 'recoveryPhone', label: 'Recovery Phone', type: 'tel' },
      { name: 'twoFactorEnabled', label: '2FA Enabled?', type: 'select', options: ['Yes', 'No'] },
      { name: 'notes', label: 'Access Notes', type: 'textarea' },
    ],
    guidance: 'Document your online accounts for services your executor may need to cancel or transfer.',
  },
  mobileBackup: {
    fields: [
      { name: 'deviceType', label: 'Device Type', type: 'select', options: ['iPhone', 'Android Phone', 'iPad', 'Android Tablet', 'Other'], required: true },
      { name: 'deviceModel', label: 'Device Model', type: 'text' },
      { name: 'backupLocation', label: 'Backup Location', type: 'select', options: ['iCloud', 'Google Drive', 'Local Computer', 'Other Cloud', 'Not backed up'], required: true },
      { name: 'backupAccountEmail', label: 'Backup Account Email', type: 'email' },
      { name: 'devicePasscode', label: 'Device Passcode Type', type: 'select', options: ['PIN', 'Pattern', 'Password', 'Biometric only'] },
      { name: 'recoveryInfo', label: 'Recovery Information', type: 'textarea' },
    ],
    guidance: 'Mobile devices often contain precious photos and messages. Ensure backups are accessible to loved ones.',
  },
  socialMedia: {
    fields: [
      { name: 'platform', label: 'Social Media Platform', type: 'text', required: true },
      { name: 'profileUrl', label: 'Profile URL', type: 'text' },
      { name: 'username', label: 'Username', type: 'text', required: true },
      { name: 'email', label: 'Associated Email', type: 'email' },
      { name: 'legacyContact', label: 'Legacy Contact Set?', type: 'select', options: ['Yes', 'No', 'Not available'] },
      { name: 'accountWishes', label: 'What to do with account', type: 'select', options: ['Memorialize', 'Delete', 'Download data then delete', 'Transfer to someone'] },
      { name: 'transferTo', label: 'Transfer to (if applicable)', type: 'text' },
    ],
    guidance: 'Most social media platforms have legacy or memorial account options. Set these up while you can.',
  },
  emailCredentials: {
    fields: [
      { name: 'provider', label: 'Email Provider', type: 'text', required: true },
      { name: 'emailAddress', label: 'Email Address', type: 'email', required: true },
      { name: 'recoveryEmail', label: 'Recovery Email', type: 'email' },
      { name: 'recoveryPhone', label: 'Recovery Phone', type: 'tel' },
      { name: 'twoFactorEnabled', label: '2FA Enabled?', type: 'select', options: ['Yes', 'No'] },
      { name: 'importance', label: 'Account Importance', type: 'select', options: ['Primary', 'Secondary', 'Work', 'Legacy'] },
      { name: 'linkedAccounts', label: 'Important Linked Accounts', type: 'textarea' },
    ],
    guidance: 'Email accounts are often the key to recovering other accounts. Document recovery options carefully.',
  },
  authenticatorKeys: {
    fields: [
      { name: 'authenticatorApp', label: 'Authenticator App Used', type: 'text', required: true },
      { name: 'backupCodes', label: 'Backup Codes Location', type: 'text', required: true },
      { name: 'linkedAccounts', label: 'Accounts Using This Authenticator', type: 'textarea' },
      { name: 'recoveryMethod', label: 'Recovery Method', type: 'textarea' },
      { name: 'cloudBackup', label: 'Cloud Backup Enabled?', type: 'select', options: ['Yes', 'No', 'Not sure'] },
    ],
    guidance: 'Authenticator backup codes are crucial. Without them, you may lose access to important accounts.',
  },
  passwords: {
    fields: [
      { name: 'passwordManager', label: 'Password Manager Used', type: 'text' },
      { name: 'masterPasswordHint', label: 'Master Password Hint', type: 'textarea' },
      { name: 'emergencyKitLocation', label: 'Emergency Kit/Recovery Location', type: 'text' },
      { name: 'familyAccess', label: 'Family Access Set Up?', type: 'select', options: ['Yes', 'No'] },
      { name: 'recoveryEmail', label: 'Recovery Email', type: 'email' },
      { name: 'additionalNotes', label: 'Access Instructions', type: 'textarea' },
    ],
    guidance: 'Use a password manager and ensure your family can access it in an emergency. Never store plain-text passwords.',
  },
  bookmarks: {
    fields: [
      { name: 'browser', label: 'Primary Browser', type: 'text', required: true },
      { name: 'syncAccount', label: 'Sync Account Email', type: 'email' },
      { name: 'bookmarkCategories', label: 'Important Bookmark Categories', type: 'textarea' },
      { name: 'exportLocation', label: 'Export File Location', type: 'text' },
    ],
    guidance: 'Bookmarks can contain important reference information. Consider exporting them periodically.',
  },
  domainNames: {
    fields: [
      { name: 'domainName', label: 'Domain Name', type: 'text', required: true },
      { name: 'registrar', label: 'Domain Registrar', type: 'text', required: true },
      { name: 'expirationDate', label: 'Expiration Date', type: 'date', required: true },
      { name: 'autoRenew', label: 'Auto-Renew Enabled?', type: 'select', options: ['Yes', 'No'] },
      { name: 'purpose', label: 'Purpose', type: 'select', options: ['Personal', 'Business', 'Investment', 'Other'] },
      { name: 'hostingProvider', label: 'Hosting Provider (if any)', type: 'text' },
      { name: 'estimatedValue', label: 'Estimated Value', type: 'text' },
    ],
    guidance: 'Domain names can be valuable assets. Ensure renewal payments continue and transfer instructions are clear.',
  },
  digitalMedia: {
    fields: [
      { name: 'mediaType', label: 'Type of Media', type: 'select', options: ['Photos', 'Videos', 'Music', 'eBooks', 'Digital Art', 'Other'], required: true },
      { name: 'storageLocation', label: 'Storage Location', type: 'text', required: true },
      { name: 'accountEmail', label: 'Account Email', type: 'email' },
      { name: 'approxSize', label: 'Approximate Size/Quantity', type: 'text' },
      { name: 'monetaryValue', label: 'Estimated Value', type: 'text' },
      { name: 'accessInstructions', label: 'Access Instructions', type: 'textarea' },
      { name: 'wishes', label: 'What to do with this media', type: 'textarea' },
    ],
    guidance: 'Digital media libraries can be valuable and sentimental. Document how to access and what to do with them.',
  },
  onlineContacts: {
    fields: [
      { name: 'contactSource', label: 'Contact Source', type: 'text', required: true },
      { name: 'accountEmail', label: 'Account Email', type: 'email', required: true },
      { name: 'approxContacts', label: 'Approximate Number of Contacts', type: 'text' },
      { name: 'exportLocation', label: 'Export Location (if backed up)', type: 'text' },
      { name: 'importantContacts', label: 'Key Contacts to Preserve', type: 'textarea' },
    ],
    guidance: 'Contact lists are often the only way to reach certain people. Export and back them up regularly.',
  },
  onlinePurchases: {
    fields: [
      { name: 'platform', label: 'Purchase Platform', type: 'text', required: true },
      { name: 'purchaseType', label: 'Type of Purchase', type: 'select', options: ['Software', 'Games', 'Subscriptions', 'Digital Goods', 'Other'], required: true },
      { name: 'accountEmail', label: 'Account Email', type: 'email' },
      { name: 'estimatedValue', label: 'Estimated Value', type: 'text' },
      { name: 'transferable', label: 'Transferable?', type: 'select', options: ['Yes', 'No', 'Unknown'] },
      { name: 'notes', label: 'Access Notes', type: 'textarea' },
    ],
    guidance: 'Many digital purchases cannot be transferred. Document what you own and any transfer restrictions.',
  },
};

// Default template for documents without specific fields
const defaultTemplate = {
  fields: [
    { name: 'title', label: 'Title/Description', type: 'text', required: true },
    { name: 'details', label: 'Details', type: 'textarea' },
    { name: 'location', label: 'Document Location', type: 'text' },
    { name: 'notes', label: 'Additional Notes', type: 'textarea' },
  ],
  guidance: 'Fill in the details for this document. Upload supporting files if available.',
};

const DocumentDetail = ({ category }) => {
  const { docKey } = useParams();
  const navigate = useNavigate();
  const { getDocument, updateDocument, addFileToDocument, removeFileFromDocument } = useVault();
  const { language, t } = useLanguage();
  const fileInputRef = useRef(null);

  const document = getDocument(category, docKey);
  const template = documentTemplates[docKey] || defaultTemplate;
  const legalRequirements = getLegalRequirements(docKey, language);
  
  const [formData, setFormData] = useState(document?.data || {});
  const [errors, setErrors] = useState({});
  const [isDirty, setIsDirty] = useState(false);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [uploadDragActive, setUploadDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState('form'); // form, legal, signing, history
  const [showShare, setShowShare] = useState(false);

  if (!document) {
    return (
      <div className="document-not-found">
        <h2>Document not found</h2>
        <p>The document you're looking for doesn't exist.</p>
        <button onClick={() => navigate(-1)} className="btn btn-primary">Go Back</button>
      </div>
    );
  }

  const getCategoryPath = () => {
    switch (category) {
      case 'legalDocuments':
        return { path: '/legal-documents', label: 'Essential Legal Documents' };
      case 'financialDocuments':
        return { path: '/financial-documents', label: 'Financial Documents' };
      case 'digitalAssets':
        return { path: '/digital-assets', label: 'Digital Identity & Assets' };
      default:
        return { path: '/dashboard', label: 'Dashboard' };
    }
  };

  const categoryInfo = getCategoryPath();

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setIsDirty(true);
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    template.fields.forEach(field => {
      if (field.required && !formData[field.name]?.trim()) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      updateDocument(category, docKey, formData, true);
      setIsDirty(false);
      setShowSaveConfirm(true);
      setTimeout(() => setShowSaveConfirm(false), 3000);
    }
  };

  const handleSaveDraft = () => {
    updateDocument(category, docKey, formData, false);
    setIsDirty(false);
  };

  const handleFileUpload = (files) => {
    Array.from(files).forEach(file => {
      // Validate file type and size
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, file: 'Invalid file type. Please upload PDF, images, or Word documents.' }));
        return;
      }

      if (file.size > maxSize) {
        setErrors(prev => ({ ...prev, file: 'File too large. Maximum size is 10MB.' }));
        return;
      }

      addFileToDocument(category, docKey, file);
    });
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setUploadDragActive(true);
    } else if (e.type === 'dragleave') {
      setUploadDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setUploadDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderField = (field) => {
    const value = formData[field.name] || '';
    const error = errors[field.name];

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            id={field.name}
            className={`form-textarea ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );
      case 'select':
        return (
          <select
            id={field.name}
            className={`form-select ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'date':
        return (
          <input
            type="date"
            id={field.name}
            className={`form-input ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
          />
        );
      case 'tel':
        return (
          <input
            type="tel"
            id={field.name}
            className={`form-input ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder="Enter phone number"
          />
        );
      case 'email':
        return (
          <input
            type="email"
            id={field.name}
            className={`form-input ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder="Enter email address"
          />
        );
      default:
        return (
          <input
            type="text"
            id={field.name}
            className={`form-input ${error ? 'error' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );
    }
  };

  return (
    <div className="document-detail">
      <Breadcrumb 
        items={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: categoryInfo.label, path: categoryInfo.path },
          { label: document.title }
        ]} 
      />

      <div className="document-detail-header">
        <div className="doc-header-content">
          <h1>{document.title}</h1>
          <div className="doc-status">
            {document.completed ? (
              <span className="status-badge completed">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                Completed
              </span>
            ) : (
              <span className="status-badge pending">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                Not Started
              </span>
            )}
            {document.lastUpdated && (
              <span className="last-updated">
                Last updated: {new Date(document.lastUpdated).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
        <div className="doc-header-actions">
          <button onClick={() => setShowShare(true)} className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3"/>
              <circle cx="6" cy="12" r="3"/>
              <circle cx="18" cy="19" r="3"/>
              <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
            </svg>
            {t('share.title')}
          </button>
          <button onClick={() => navigate(categoryInfo.path)} className="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </button>
        </div>
      </div>

      {showSaveConfirm && (
        <div className="save-confirmation">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          Document saved successfully!
        </div>
      )}

      <div className="document-detail-content">
        <div className="detail-main">
          {/* Tab Navigation */}
          <div className="detail-tabs">
            <button 
              className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
              onClick={() => setActiveTab('form')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
              {t('documentDetail.tabs.form')}
            </button>
            <button 
              className={`tab-btn ${activeTab === 'legal' ? 'active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/>
              </svg>
              {t('documentDetail.tabs.legalRequirements')}
            </button>
            <button 
              className={`tab-btn ${activeTab === 'signing' ? 'active' : ''}`}
              onClick={() => setActiveTab('signing')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
              {t('documentDetail.tabs.signing')}
            </button>
            <button 
              className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              {t('documentDetail.tabs.history')}
            </button>
          </div>

          {/* Guidance Card */}
          {activeTab === 'form' && (
          <div className="guidance-card">
            <div className="guidance-icon">💡</div>
            <div className="guidance-content">
              <h4>{t('documentDetail.guidance')}</h4>
              <p>{template.guidance}</p>
            </div>
          </div>
          )}

          {/* AI Contract Analyzer for Rental Agreements */}
          {activeTab === 'form' && docKey === 'rentalAgreements' && (
            <AIContractAnalyzer 
              documentType="rentalAgreement"
              onAnalysisComplete={(result) => {
                console.log('Contract analysis completed:', result);
              }}
            />
          )}

          {/* Form */}
          {activeTab === 'form' && (
          <form onSubmit={handleSubmit} className="document-form">
            <div className="form-section">
              <h3>{t('documentDetail.documentInfo')}</h3>
              <div className="form-grid">
                {template.fields.map(field => (
                  <div 
                    key={field.name} 
                    className={`form-group ${field.type === 'textarea' ? 'full-width' : ''}`}
                  >
                    <label htmlFor={field.name} className="form-label">
                      {field.label}
                      {field.required && <span className="required">*</span>}
                    </label>
                    {renderField(field)}
                    {errors[field.name] && (
                      <span className="form-error">{errors[field.name]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* File Upload Section */}
            <div className="form-section">
              <h3>Supporting Documents</h3>
              <p className="section-description">
                Upload copies of relevant documents (PDF, images, or Word files up to 10MB each).
              </p>

              <div 
                className={`upload-area ${uploadDragActive ? 'active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => handleFileUpload(e.target.files)}
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.gif,.doc,.docx"
                  style={{ display: 'none' }}
                />
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="17,8 12,3 7,8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p>Drag and drop files here, or click to browse</p>
                <span>PDF, JPG, PNG, GIF, DOC, DOCX up to 10MB</span>
              </div>
              {errors.file && <span className="form-error">{errors.file}</span>}

              {/* Uploaded Files List */}
              {document.files && document.files.length > 0 && (
                <div className="uploaded-files">
                  <h4>Uploaded Files</h4>
                  <ul className="files-list">
                    {document.files.map(file => (
                      <li key={file.id} className="file-item-wrapper">
                        <div className="file-item">
                          <div className="file-info">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/>
                              <polyline points="14,2 14,8 20,8"/>
                            </svg>
                            <div>
                              <span className="file-name">{file.name}</span>
                              <span className="file-meta">
                                {formatFileSize(file.size)} • Uploaded {new Date(file.uploadedAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <div className="file-actions">
                            <AIScanButton 
                              file={file} 
                              documentType={docKey}
                              onScanComplete={(result) => {
                                console.log('Scan completed for', file.name, result);
                              }}
                            />
                            <button 
                              type="button"
                              className="file-remove"
                              onClick={() => removeFileFromDocument(category, docKey, file.id)}
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="3,6 5,6 21,6"/>
                                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button type="button" onClick={handleSaveDraft} className="btn btn-secondary">
                Save as Draft
              </button>
              <button type="submit" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                  <polyline points="17,21 17,13 7,13 7,21"/>
                  <polyline points="7,3 7,8 15,8"/>
                </svg>
                {t('documentDetail.saveComplete')}
              </button>
            </div>
          </form>
          )}

          {/* Legal Requirements Tab */}
          {activeTab === 'legal' && legalRequirements && (
            <div className="legal-requirements-section">
              <div className="legal-header">
                <h3>{t('documentDetail.legalRequirements.title')}</h3>
                <p className="legal-subtitle">{t('documentDetail.legalRequirements.subtitle')}</p>
              </div>

              {/* Source Links */}
              {legalRequirements.sources && legalRequirements.sources.length > 0 && (
                <div className="legal-sources">
                  <h4>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    {t('documentDetail.legalRequirements.sources')}
                  </h4>
                  <ul className="sources-list">
                    {legalRequirements.sources.map((source, index) => (
                      <li key={index}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          <span>{source.name}</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                            <polyline points="15,3 21,3 21,9"/>
                            <line x1="10" y1="14" x2="21" y2="3"/>
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="legal-requirements-grid">
                {legalRequirements.requirements.map((req, index) => (
                  <div key={index} className={`legal-requirement-card ${req.mandatory ? 'mandatory' : ''}`}>
                    <div className="requirement-header">
                      <span className={`requirement-badge ${req.mandatory ? 'mandatory' : 'optional'}`}>
                        {req.mandatory ? t('documentDetail.legalRequirements.mandatory') : t('documentDetail.legalRequirements.optional')}
                      </span>
                    </div>
                    <h4>{req.title}</h4>
                    <p>{req.description}</p>
                    {req.lawReference && (
                      <div className="law-reference">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/>
                        </svg>
                        {req.lawReference}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {legalRequirements.tips && legalRequirements.tips.length > 0 && (
                <div className="legal-tips">
                  <h4>{t('documentDetail.legalRequirements.tips')}</h4>
                  <ul>
                    {legalRequirements.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {legalRequirements.warnings && legalRequirements.warnings.length > 0 && (
                <div className="legal-warnings">
                  <h4>⚠️ {t('documentDetail.legalRequirements.warnings')}</h4>
                  <ul>
                    {legalRequirements.warnings.map((warning, index) => (
                      <li key={index}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'legal' && !legalRequirements && (
            <div className="no-legal-requirements">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/>
              </svg>
              <h3>{t('documentDetail.legalRequirements.notAvailable')}</h3>
              <p>{t('documentDetail.legalRequirements.notAvailableDesc')}</p>
            </div>
          )}

          {/* Digital Signing Tab */}
          {activeTab === 'signing' && (
            <DigitalSigning 
              document={document}
              category={category}
              docKey={docKey}
            />
          )}

          {/* Version History Tab */}
          {activeTab === 'history' && (
            <VersionHistory 
              document={document}
              category={category}
              docKey={docKey}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="detail-sidebar">
          <div className="sidebar-card security-card">
            <div className="sidebar-card-header">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <h4>Security Status</h4>
            </div>
            <div className="security-features">
              <div className="security-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <span>256-bit AES Encryption</span>
              </div>
              <div className="security-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <span>Encrypted at Rest</span>
              </div>
              <div className="security-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
                <span>Secure Transmission</span>
              </div>
            </div>
          </div>

          <div className="sidebar-card tips-card">
            <h4>Tips</h4>
            <ul className="tips-list">
              <li>Keep your information up to date</li>
              <li>Upload clear copies of documents</li>
              <li>Review annually or after life changes</li>
              <li>Set up succession access in settings</li>
            </ul>
          </div>

          <div className="sidebar-card help-card">
            <h4>Need Help?</h4>
            <p>Not sure what to include? Our guides can help you understand what's important.</p>
            <button className="btn btn-outline btn-sm">View Guide</button>
          </div>
        </div>
      </div>

      {/* Secure Share Modal */}
      <SecureShare 
        isOpen={showShare} 
        onClose={() => setShowShare(false)} 
        document={document}
      />
    </div>
  );
};

export default DocumentDetail;
