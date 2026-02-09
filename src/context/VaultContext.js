import React, { createContext, useContext, useState, useCallback } from 'react';

// Initial document templates and structure
const initialDocuments = {
  // Category I - Essential Legal Documents
  legalDocuments: {
    will: { title: 'Last Will & Testament', completed: false, data: null, files: [] },
    powerOfAttorney: { title: 'Power of Attorney', completed: false, data: null, files: [] },
    healthcarePOA: { title: 'Healthcare Power of Attorney', completed: false, data: null, files: [] },
    advanceDirective: { title: 'Advance Healthcare Directive (Living Will)', completed: false, data: null, files: [] },
    childrenCare: { title: "Children's Care Wishes", completed: false, data: null, files: [] },
    petCare: { title: 'Pet Care Wishes', completed: false, data: null, files: [] },
    beneficiaryDesignations: { title: 'Beneficiary Designations', completed: false, data: null, files: [] },
    birthCertificate: { title: 'Birth Certificate', completed: false, data: null, files: [] },
    marriageCertificate: { title: 'Marriage Certificate', completed: false, data: null, files: [] },
    divorceDecree: { title: 'Divorce Decree', completed: false, data: null, files: [] },
    passport: { title: 'Passport', completed: false, data: null, files: [] },
    dutchId: { title: 'Dutch ID Card (Identiteitskaart)', completed: false, data: null, files: [], eidasVerified: false },
    licenses: { title: 'Licenses and Permits', completed: false, data: null, files: [] },
    citizenshipPapers: { title: 'Citizenship Papers', completed: false, data: null, files: [] },
    employmentContracts: { title: 'Employment/Labour Contracts', completed: false, data: null, files: [] },
    bsnVerification: { title: 'BSN Verification', completed: false, data: null, files: [], eidasVerified: false },
    diplomaCertificates: { title: 'Diploma & Degree Certificates', completed: false, data: null, files: [] },
    professionalCertifications: { title: 'Professional Certifications', completed: false, data: null, files: [] },
    academicTranscripts: { title: 'Academic Transcripts', completed: false, data: null, files: [] },
    medicalRecords: { title: 'Medical Records', completed: false, data: null, files: [] },
    medicalPrescriptions: { title: 'Medical Prescriptions & Medications', completed: false, data: null, files: [] },
    funeralPreferences: { title: 'Funeral/Memorial Preferences', completed: false, data: null, files: [] },
    organDonation: { title: 'Organ Donation Wishes', completed: false, data: null, files: [] },
    obituary: { title: 'Obituary', completed: false, data: null, files: [] },
    livingTrust: { title: 'Living Trust', completed: false, data: null, files: [] },
    bequeathments: { title: 'Bequeathments', completed: false, data: null, files: [] },
    conditionalGifts: { title: 'Conditional Gifts (Schenkingen met Voorwaarden)', completed: false, data: null, files: [] },
  },
  // Category II - Financial Documents
  financialDocuments: {
    lifeInsurance: { title: 'Life Insurance Policies', completed: false, data: null, files: [] },
    annuityContracts: { title: 'Annuity Contracts', completed: false, data: null, files: [] },
    retirementAccounts: { title: 'Retirement Accounts', completed: false, data: null, files: [] },
    investmentAccounts: { title: 'Investment Accounts', completed: false, data: null, files: [] },
    bankAccounts: { title: 'Bank Account Information', completed: false, data: null, files: [] },
    creditCards: { title: 'Credit Card Accounts', completed: false, data: null, files: [] },
    loanDocuments: { title: 'Loan Documents', completed: false, data: null, files: [] },
    propertyDeeds: { title: 'Property Deeds', completed: false, data: null, files: [] },
    rentalAgreements: { title: 'Rental Agreements', completed: false, data: null, files: [] },
    vehicleTitles: { title: 'Vehicle Titles', completed: false, data: null, files: [] },
    warranties: { title: 'Purchase Warranties and Guarantees', completed: false, data: null, files: [] },
    digitalReceipts: { title: 'Digital Receipts', completed: false, data: null, files: [] },
  },
  // Category III - Digital Identity & Assets
  digitalAssets: {
    onlineAccounts: { title: 'Online Accounts Recovery', completed: false, data: null, files: [] },
    mobileBackup: { title: 'Mobile Backup', completed: false, data: null, files: [] },
    socialMedia: { title: 'Social Media Recovery', completed: false, data: null, files: [] },
    emailCredentials: { title: 'Email Credentials', completed: false, data: null, files: [] },
    authenticatorKeys: { title: 'Authenticator Recovery Keys', completed: false, data: null, files: [] },
    passwords: { title: 'Passwords', completed: false, data: null, files: [] },
    bookmarks: { title: 'Bookmarks', completed: false, data: null, files: [] },
    domainNames: { title: 'Domain Names Ownership', completed: false, data: null, files: [] },
    digitalMedia: { title: 'Digital Media Ownership', completed: false, data: null, files: [] },
    onlineContacts: { title: 'Online Contacts', completed: false, data: null, files: [] },
    onlinePurchases: { title: 'Online Purchases', completed: false, data: null, files: [] },
    cryptoWallets: { title: 'Cryptocurrency Wallets', completed: false, data: null, files: [] },
    cryptoRecovery: { title: 'Crypto Recovery Phrases', completed: false, data: null, files: [] },
    cryptoExchanges: { title: 'Crypto Exchange Accounts', completed: false, data: null, files: [] },
  },
};

// Succession/Beneficiary data
const initialSuccession = {
  primaryBeneficiary: null,
  secondaryBeneficiary: null,
  executor: null,
  accessInstructions: '',
};

const VaultContext = createContext(null);

export const useVault = () => {
  const context = useContext(VaultContext);
  if (!context) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
};

export const VaultProvider = ({ children }) => {
  const [documents, setDocuments] = useState(initialDocuments);
  const [succession, setSuccession] = useState(initialSuccession);
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate progress for each category
  const calculateProgress = useCallback((category) => {
    const docs = documents[category];
    if (!docs) return { completed: 0, total: 0, percentage: 0 };
    
    const total = Object.keys(docs).length;
    const completed = Object.values(docs).filter(doc => doc.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { completed, total, percentage };
  }, [documents]);

  // Get overall progress
  const getOverallProgress = useCallback(() => {
    const categories = ['legalDocuments', 'financialDocuments', 'digitalAssets'];
    let totalCompleted = 0;
    let totalDocs = 0;
    
    categories.forEach(cat => {
      const progress = calculateProgress(cat);
      totalCompleted += progress.completed;
      totalDocs += progress.total;
    });
    
    return {
      completed: totalCompleted,
      total: totalDocs,
      percentage: totalDocs > 0 ? Math.round((totalCompleted / totalDocs) * 100) : 0,
    };
  }, [calculateProgress]);

  // Update a specific document
  const updateDocument = useCallback((category, docKey, data, markComplete = true) => {
    setDocuments(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [docKey]: {
          ...prev[category][docKey],
          data,
          completed: markComplete,
          lastUpdated: new Date().toISOString(),
        },
      },
    }));

    // Add notification
    addNotification({
      type: 'success',
      message: `${documents[category][docKey].title} has been saved successfully.`,
    });
  }, [documents]);

  // Add file to document
  const addFileToDocument = useCallback((category, docKey, file) => {
    const fileData = {
      id: Date.now(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
      // In a real app, this would be a URL from cloud storage
      // For demo, we create a local object URL
      url: URL.createObjectURL(file),
    };

    setDocuments(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [docKey]: {
          ...prev[category][docKey],
          files: [...prev[category][docKey].files, fileData],
        },
      },
    }));

    addNotification({
      type: 'success',
      message: `File "${file.name}" uploaded successfully.`,
    });

    return fileData;
  }, []);

  // Remove file from document
  const removeFileFromDocument = useCallback((category, docKey, fileId) => {
    setDocuments(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [docKey]: {
          ...prev[category][docKey],
          files: prev[category][docKey].files.filter(f => f.id !== fileId),
        },
      },
    }));
  }, []);

  // Update succession information
  const updateSuccession = useCallback((data) => {
    setSuccession(prev => ({ ...prev, ...data }));
    addNotification({
      type: 'success',
      message: 'Succession planning information updated.',
    });
  }, []);

  // Add notification
  const addNotification = useCallback((notification) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { ...notification, id }]);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  // Remove notification
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Search documents
  const searchDocuments = useCallback((query) => {
    if (!query.trim()) return [];

    const results = [];
    const lowerQuery = query.toLowerCase();

    Object.entries(documents).forEach(([category, docs]) => {
      Object.entries(docs).forEach(([key, doc]) => {
        if (
          doc.title.toLowerCase().includes(lowerQuery) ||
          (doc.data && JSON.stringify(doc.data).toLowerCase().includes(lowerQuery))
        ) {
          results.push({
            category,
            key,
            ...doc,
          });
        }
      });
    });

    return results;
  }, [documents]);

  // Get document by key
  const getDocument = useCallback((category, docKey) => {
    return documents[category]?.[docKey] || null;
  }, [documents]);

  // Reset all documents (for demo purposes)
  const resetVault = useCallback(() => {
    setDocuments(initialDocuments);
    setSuccession(initialSuccession);
    addNotification({
      type: 'info',
      message: 'Vault has been reset to initial state.',
    });
  }, []);

  const value = {
    documents,
    succession,
    notifications,
    searchQuery,
    setSearchQuery,
    calculateProgress,
    getOverallProgress,
    updateDocument,
    addFileToDocument,
    removeFileFromDocument,
    updateSuccession,
    addNotification,
    removeNotification,
    searchDocuments,
    getDocument,
    resetVault,
  };

  return (
    <VaultContext.Provider value={value}>
      {children}
    </VaultContext.Provider>
  );
};

export default VaultContext;
