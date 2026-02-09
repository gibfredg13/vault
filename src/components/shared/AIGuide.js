import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useVault } from '../../context/VaultContext';
import { useAIConfig } from '../../context/AIConfigContext';
import './AIGuide.css';

const AIGuide = () => {
  const { t, language } = useLanguage();
  const { documents, getOverallProgress } = useVault();
  const { config, sendMessage: sendAIMessage, addChatLog } = useAIConfig();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState('guidance');
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [showPulse, setShowPulse] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  const progress = getOverallProgress();

  // Get critical missing documents
  const getCriticalMissing = () => {
    const critical = [];
    const legalDocs = documents.legalDocuments || {};
    const financialDocs = documents.financialDocuments || {};
    
    if (!legalDocs.will?.completed) {
      critical.push({
        key: 'will',
        name: t('legal.will'),
        path: '/legal-documents/will',
        priority: 1,
        reason: t('legal.willExplanation')
      });
    }
    if (!legalDocs.powerOfAttorney?.completed) {
      critical.push({
        key: 'poa',
        name: t('legal.powerOfAttorney'),
        path: '/legal-documents/powerOfAttorney',
        priority: 2,
        reason: t('legal.poaExplanation')
      });
    }
    if (!legalDocs.healthcarePOA?.completed) {
      critical.push({
        key: 'healthcare',
        name: t('legal.healthcareDirective'),
        path: '/legal-documents/healthcarePOA',
        priority: 3,
        reason: t('ai.digitalSecurity')
      });
    }
    if (!financialDocs.lifeInsurance?.completed) {
      critical.push({
        key: 'insurance',
        name: t('ai.reviewInsurance'),
        path: '/financial-documents/lifeInsurance',
        priority: 4,
        reason: t('ai.verifyBeneficiaries')
      });
    }
    
    return critical.sort((a, b) => a.priority - b.priority);
  };

  const criticalMissing = getCriticalMissing();

  // Contextual tips based on current page
  const getContextualTips = () => {
    const path = location.pathname;
    
    if (path.includes('/legal-documents')) {
      return {
        title: t('ai.legalTipsTitle'),
        tips: [
          {
            icon: '⚖️',
            text: t('legal.willExplanation')
          },
          {
            icon: '📝',
            text: t('ai.createWill')
          },
          {
            icon: '👤',
            text: t('legal.executorExplanation')
          }
        ]
      };
    }
    
    if (path.includes('/financial-documents')) {
      return {
        title: t('ai.financialTipsTitle'),
        tips: [
          {
            icon: '💶',
            text: t('ai.verifyBeneficiaries')
          },
          {
            icon: '🏠',
            text: t('ai.setupBeneficiaries')
          },
          {
            icon: '📊',
            text: t('ai.digitalSecurity')
          }
        ]
      };
    }
    
    if (path.includes('/digital-assets')) {
      return {
        title: t('ai.digitalTipsTitle'),
        tips: [
          {
            icon: '🔐',
            text: t('ai.digitalLegacy')
          },
          {
            icon: '📱',
            text: t('ai.digitalSecurity')
          },
          {
            icon: '💻',
            text: t('ai.criticalMissing')
          }
        ]
      };
    }
    
    if (path.includes('/succession')) {
      return {
        title: t('ai.successionTipsTitle'),
        tips: [
          {
            icon: '👥',
            text: t('legal.beneficiaryExplanation')
          },
          {
            icon: '📞',
            text: t('ai.verifyBeneficiaries')
          },
          {
            icon: '🤝',
            text: t('ai.recommendations')
          }
        ]
      };
    }
    
    // Default dashboard tips
    return {
      title: t('ai.gettingStartedTitle'),
      tips: [
        {
          icon: '🎯',
          text: t('ai.whereToStart')
        },
        {
          icon: '⏰',
          text: t('ai.whatsImportant')
        },
        {
          icon: '🔄',
          text: t('ai.recommendations')
        }
      ]
    };
  };

  const contextualTips = getContextualTips();

  // Legal explanations
  const legalConcepts = [
    {
      term: t('legal.will'),
      explanation: t('legal.willExplanation')
    },
    {
      term: t('legal.powerOfAttorney'),
      explanation: t('legal.poaExplanation')
    },
    {
      term: t('legal.executor'),
      explanation: t('legal.executorExplanation')
    },
    {
      term: t('legal.beneficiaryTerm'),
      explanation: t('legal.beneficiaryExplanation')
    },
    {
      term: t('legal.forcedHeirship'),
      explanation: t('legal.forcedHeirshipExplanation')
    },
    {
      term: t('legal.inheritanceTax'),
      explanation: t('legal.inheritanceTaxExplanation')
    }
  ];

  // Check for custom response matches
  const checkCustomResponses = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    const customResponses = config.customResponses || [];
    
    for (const resp of customResponses) {
      if (!resp.isActive) continue;
      
      for (const keyword of resp.keywords) {
        if (lowerMessage.includes(keyword.toLowerCase())) {
          return {
            matched: true,
            response: resp.response,
            category: resp.category,
          };
        }
      }
    }
    return { matched: false };
  };

  // Smart AI responses based on user questions
  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // First check custom responses from admin panel
    const customMatch = checkCustomResponses(userMessage);
    if (customMatch.matched) {
      return customMatch.response;
    }
    
    // Will-related questions
    if (lowerMessage.includes('testament') || lowerMessage.includes('will')) {
      return language === 'nl'
        ? 'Een testament is essentieel om te bepalen wie wat erft. In Nederland zijn er drie soorten: handgeschreven, depot en notarieel. Ik raad het notarieel testament aan voor de beste rechtszekerheid. Wilt u dat ik u help met het opstellen?'
        : 'A will is essential to determine who inherits what. In the Netherlands, there are three types: handwritten, depot, and notarial. I recommend a notarial will for the best legal certainty. Would you like me to help you set one up?';
    }
    
    // Power of Attorney questions
    if (lowerMessage.includes('volmacht') || lowerMessage.includes('power of attorney') || lowerMessage.includes('poa')) {
      return language === 'nl'
        ? 'Een volmacht stelt iemand in staat namens u te handelen als u dit zelf niet kunt. Dit is cruciaal voor bankzaken, vastgoed en medische beslissingen. Ik raad aan om zowel een algemene als een medische volmacht op te stellen.'
        : 'A power of attorney allows someone to act on your behalf when you cannot. This is crucial for banking, real estate, and medical decisions. I recommend setting up both a general and healthcare power of attorney.';
    }
    
    // Start/begin questions
    if (lowerMessage.includes('start') || lowerMessage.includes('begin') || lowerMessage.includes('waar moet ik')) {
      if (criticalMissing.length > 0) {
        const first = criticalMissing[0];
        return language === 'nl'
          ? `Ik raad aan te beginnen met uw ${first.name}. ${first.reason}. Dit is het meest urgente document in uw vault. Zal ik u daarheen leiden?`
          : `I recommend starting with your ${first.name}. ${first.reason}. This is the most urgent document in your vault. Shall I guide you there?`;
      }
      return language === 'nl'
        ? 'Goed nieuws! U heeft alle kritieke documenten voltooid. Focus nu op het bijwerken van contactgegevens en het toevoegen van extra details.'
        : 'Good news! You\'ve completed all critical documents. Now focus on updating contact information and adding extra details.';
    }
    
    // Important/priority questions
    if (lowerMessage.includes('belangrijk') || lowerMessage.includes('important') || lowerMessage.includes('priority') || lowerMessage.includes('prioriteit')) {
      return language === 'nl'
        ? `De belangrijkste prioriteiten zijn: 1) Testament - juridisch verplicht voor goede verdeling, 2) Volmacht - bescherming bij wilsonbekwaamheid, 3) Medische volmacht - uw zorgwensen, 4) Levensverzekering - financiële zekerheid. U mist momenteel ${criticalMissing.length} van deze kritieke documenten.`
        : `The most important priorities are: 1) Will - legally required for proper distribution, 2) Power of Attorney - protection if incapacitated, 3) Healthcare directive - your care wishes, 4) Life insurance - financial security. You're currently missing ${criticalMissing.length} of these critical documents.`;
    }
    
    // Tax/inheritance tax questions
    if (lowerMessage.includes('belasting') || lowerMessage.includes('tax') || lowerMessage.includes('erfbelasting')) {
      return language === 'nl'
        ? 'Erfbelasting in Nederland varieert van 10-40% afhankelijk van de relatie. Partners en kinderen hebben de hoogste vrijstellingen (€723.526 en €22.918). Goede planning kan de belastingdruk aanzienlijk verlagen. Overweeg een gesprek met een financieel adviseur.'
        : 'Inheritance tax in the Netherlands ranges from 10-40% depending on the relationship. Partners and children have the highest exemptions (€723,526 and €22,918). Good planning can significantly reduce the tax burden. Consider consulting a financial advisor.';
    }
    
    // Children/family questions
    if (lowerMessage.includes('kinderen') || lowerMessage.includes('children') || lowerMessage.includes('family')) {
      return language === 'nl'
        ? 'In Nederland hebben kinderen altijd recht op de legitieme portie - minimaal de helft van hun wettelijk erfdeel. Dit kunt u niet uitsluiten. Wel kunt u bepalen hoe en wanneer ze hun erfdeel ontvangen, bijvoorbeeld via een testamentair fonds.'
        : 'In the Netherlands, children always have the right to their legitimate portion - at least half of their legal inheritance share. You cannot exclude this. However, you can determine how and when they receive their share, for example through a testamentary trust.';
    }
    
    // Digital assets questions
    if (lowerMessage.includes('digital') || lowerMessage.includes('crypto') || lowerMessage.includes('online') || lowerMessage.includes('wachtwoord')) {
      return language === 'nl'
        ? 'Digitale bezittingen worden vaak vergeten in estate planning. Zorg voor: 1) Een lijst van alle accounts, 2) Toegangsinstructies voor uw wachtwoordmanager, 3) Recovery phrases voor crypto wallets, 4) Inactieve account managers bij Google/Apple. Ik help u graag hiermee.'
        : 'Digital assets are often forgotten in estate planning. Ensure: 1) A list of all accounts, 2) Access instructions for your password manager, 3) Recovery phrases for crypto wallets, 4) Inactive account managers at Google/Apple. I\'m happy to help you with this.';
    }
    
    // Default helpful response
    return language === 'nl'
      ? `Bedankt voor uw vraag! Op basis van uw vault-status (${progress.percentage}% compleet) met ${criticalMissing.length} ontbrekende kritieke documenten, raad ik aan om te focussen op de meest urgente items. Stel gerust specifieke vragen over juridische documenten, erfbelasting, of hoe u moet beginnen.`
      : `Thank you for your question! Based on your vault status (${progress.percentage}% complete) with ${criticalMissing.length} missing critical documents, I recommend focusing on the most urgent items. Feel free to ask specific questions about legal documents, inheritance tax, or how to get started.`;
  };

  // Initialize with welcome message
  useEffect(() => {
    if (chatMessages.length === 0) {
      const welcomeMessage = {
        id: 1,
        type: 'assistant',
        message: language === 'nl'
          ? `Welkom bij uw ING Vault Assistent! 🏦\n\nIk ben hier om u te helpen met:\n• Juridische documenten en procedures\n• Wat belangrijk is voor uw situatie\n• Stap-voor-stap begeleiding\n\nUw vault is ${progress.percentage}% compleet. ${criticalMissing.length > 0 ? `U mist nog ${criticalMissing.length} kritieke documenten.` : 'Uitstekend werk!'}`
          : `Welcome to your ING Vault Assistant! 🏦\n\nI'm here to help you with:\n• Legal documents and procedures\n• What's important for your situation\n• Step-by-step guidance\n\nYour vault is ${progress.percentage}% complete. ${criticalMissing.length > 0 ? `You're missing ${criticalMissing.length} critical documents.` : 'Excellent work!'}`
      };
      setChatMessages([welcomeMessage]);
    }
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Hide pulse after first open
  useEffect(() => {
    if (isOpen) {
      setShowPulse(false);
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: inputMessage
    };

    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Use real AI if configured, otherwise use fallback
    if (config.isConfigured && config.apiKey) {
      try {
        // Build conversation history for context
        const conversationHistory = chatMessages.slice(-6).map(msg => ({
          role: msg.type === 'assistant' ? 'assistant' : 'user',
          content: msg.message,
        }));

        // Add vault context
        let contextInfo = `\n\nUser vault status: ${progress.percentage}% complete. Missing critical documents: ${criticalMissing.length}.`;
        if (criticalMissing.length > 0) {
          contextInfo += ` Missing: ${criticalMissing.map(d => d.name).join(', ')}.`;
        }

        const result = await sendAIMessage(inputMessage + contextInfo, conversationHistory);

        if (result.success) {
          const assistantMessage = {
            id: Date.now() + 1,
            type: 'assistant',
            message: result.message,
          };
          setChatMessages(prev => [...prev, assistantMessage]);

          // Log the Q&A with token usage
          addChatLog(inputMessage, result.message, {
            inputTokens: result.usage?.promptTokenCount || result.usage?.prompt_tokens || 0,
            outputTokens: result.usage?.candidatesTokenCount || result.usage?.completion_tokens || 0,
            totalTokens: result.usage?.totalTokenCount || result.usage?.total_tokens || 0,
          }, 'ai-guide');
        } else {
          // AI error, fall back to local response
          const response = generateAIResponse(inputMessage);
          const assistantMessage = {
            id: Date.now() + 1,
            type: 'assistant',
            message: response + (language === 'nl' ? ' (Lokale modus)' : ' (Local mode)'),
          };
          setChatMessages(prev => [...prev, assistantMessage]);
          addChatLog(inputMessage, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, 'ai-guide-fallback');
        }
      } catch (error) {
        // Error, fall back to local response
        const response = generateAIResponse(inputMessage);
        const assistantMessage = {
          id: Date.now() + 1,
          type: 'assistant',
          message: response + (language === 'nl' ? ' (Lokale modus)' : ' (Local mode)'),
        };
        setChatMessages(prev => [...prev, assistantMessage]);
        addChatLog(inputMessage, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, 'ai-guide-error');
      }
      setIsTyping(false);
    } else {
      // Fallback to local responses when AI is not configured
      setTimeout(() => {
        // Check if this is a custom response
        const customMatch = checkCustomResponses(inputMessage);
        const response = generateAIResponse(inputMessage);
        const origin = customMatch.matched ? 'ai-guide-custom' : 'ai-guide-local';
        
        const assistantMessage = {
          id: Date.now() + 1,
          type: 'assistant',
          message: response,
        };
        setChatMessages(prev => [...prev, assistantMessage]);
        
        // Log the local response with appropriate origin
        addChatLog(inputMessage, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, origin);
        
        setIsTyping(false);
      }, 800);
    }
  };

  const handleQuickAction = async (action) => {
    if (action.type === 'navigate') {
      navigate(action.path);
      setIsOpen(false);
    } else if (action.type === 'chat') {
      setActiveTab('chat');
      const userMessage = {
        id: Date.now(),
        type: 'user',
        message: action.message
      };
      setChatMessages(prev => [...prev, userMessage]);
      setIsTyping(true);
      
      // Use real AI if configured
      if (config.isConfigured && config.apiKey) {
        try {
          const conversationHistory = chatMessages.slice(-6).map(msg => ({
            role: msg.type === 'assistant' ? 'assistant' : 'user',
            content: msg.message,
          }));

          const result = await sendAIMessage(action.message, conversationHistory);

          if (result.success) {
            const assistantMessage = {
              id: Date.now() + 1,
              type: 'assistant',
              message: result.message,
            };
            setChatMessages(prev => [...prev, assistantMessage]);
            addChatLog(action.message, result.message, {
              inputTokens: result.usage?.promptTokenCount || result.usage?.prompt_tokens || 0,
              outputTokens: result.usage?.candidatesTokenCount || result.usage?.completion_tokens || 0,
              totalTokens: result.usage?.totalTokenCount || result.usage?.total_tokens || 0,
            }, 'ai-guide-quick');
          } else {
            const response = generateAIResponse(action.message);
            const assistantMessage = { id: Date.now() + 1, type: 'assistant', message: response };
            setChatMessages(prev => [...prev, assistantMessage]);
            addChatLog(action.message, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, 'ai-guide-local');
          }
        } catch {
          const response = generateAIResponse(action.message);
          const assistantMessage = { id: Date.now() + 1, type: 'assistant', message: response };
          setChatMessages(prev => [...prev, assistantMessage]);
          addChatLog(action.message, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, 'ai-guide-local');
        }
        setIsTyping(false);
      } else {
        setTimeout(() => {
          const response = generateAIResponse(action.message);
          const assistantMessage = {
            id: Date.now() + 1,
            type: 'assistant',
            message: response
          };
          setChatMessages(prev => [...prev, assistantMessage]);
          addChatLog(action.message, response, { inputTokens: 0, outputTokens: 0, totalTokens: 0 }, 'ai-guide-local');
          setIsTyping(false);
        }, 1200);
      }
    }
  };

  return (
    <>
      {/* Floating AI Button */}
      <button 
        className={`ai-guide-button ${showPulse ? 'pulse' : ''} ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label={t('ai.openAssistant')}
      >
        <div className="ai-button-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
            <circle cx="7.5" cy="14.5" r="1.5"/>
            <circle cx="16.5" cy="14.5" r="1.5"/>
          </svg>
        </div>
        <span className="ai-button-label">
          {t('ai.aiHelp')}
        </span>
        {criticalMissing.length > 0 && (
          <span className="ai-button-badge">{criticalMissing.length}</span>
        )}
      </button>

      {/* AI Guide Panel */}
      <div className={`ai-guide-panel ${isOpen ? 'open' : ''} ${isMinimized ? 'minimized' : ''}`}>
        {/* Panel Header */}
        <div className="ai-guide-header">
          <div className="ai-guide-header-left">
            <div className="ai-guide-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                <circle cx="7.5" cy="14.5" r="1.5" fill="white"/>
                <circle cx="16.5" cy="14.5" r="1.5" fill="white"/>
              </svg>
            </div>
            <div className="ai-guide-title">
              <h3>{t('ai.title')}</h3>
              <span className="ai-guide-status">
                <span className="status-dot"></span>
                {t('ai.alwaysAvailable')}
              </span>
            </div>
          </div>
          <div className="ai-guide-header-right">
            <button 
              className="ai-guide-minimize"
              onClick={() => setIsMinimized(!isMinimized)}
              aria-label={isMinimized ? t('common.expand') : t('common.minimize')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMinimized ? (
                  <polyline points="15 3 21 3 21 9"/>
                ) : (
                  <line x1="5" y1="12" x2="19" y2="12"/>
                )}
              </svg>
            </button>
            <button 
              className="ai-guide-close"
              onClick={() => setIsOpen(false)}
              aria-label={t('common.close')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Panel Tabs */}
        <div className="ai-guide-tabs">
          <button 
            className={`ai-guide-tab ${activeTab === 'guidance' ? 'active' : ''}`}
            onClick={() => setActiveTab('guidance')}
          >
            <span className="tab-icon">🎯</span>
            {t('ai.guidance')}
          </button>
          <button 
            className={`ai-guide-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <span className="tab-icon">💬</span>
            {t('ai.chat')}
          </button>
          <button 
            className={`ai-guide-tab ${activeTab === 'legal' ? 'active' : ''}`}
            onClick={() => setActiveTab('legal')}
          >
            <span className="tab-icon">⚖️</span>
            {t('ai.legal')}
          </button>
        </div>

        {/* Panel Content */}
        <div className="ai-guide-content">
          {/* Guidance Tab */}
          {activeTab === 'guidance' && (
            <div className="guidance-content">
              {/* Progress Overview */}
              <div className="guidance-progress">
                <div className="progress-header">
                  <span className="progress-label">
                    {t('ai.vaultProgress')}
                  </span>
                  <span className="progress-value">{progress.percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${progress.percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Critical Missing Documents */}
              {criticalMissing.length > 0 && (
                <div className="guidance-section">
                  <h4 className="section-title">
                    <span className="title-icon">⚠️</span>
                    {t('ai.priorityActions')}
                  </h4>
                  <div className="priority-list">
                    {criticalMissing.slice(0, 3).map((doc, index) => (
                      <button
                        key={doc.key}
                        className="priority-item"
                        onClick={() => handleQuickAction({ type: 'navigate', path: doc.path })}
                      >
                        <span className="priority-number">{index + 1}</span>
                        <div className="priority-content">
                          <span className="priority-name">{doc.name}</span>
                          <span className="priority-reason">{doc.reason}</span>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="9 18 15 12 9 6"/>
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Tips */}
              <div className="guidance-section">
                <h4 className="section-title">
                  <span className="title-icon">💡</span>
                  {contextualTips.title}
                </h4>
                <div className="tips-list">
                  {contextualTips.tips.map((tip, index) => (
                    <div key={index} className="tip-item">
                      <span className="tip-icon">{tip.icon}</span>
                      <span className="tip-text">{tip.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Questions */}
              <div className="guidance-section">
                <h4 className="section-title">
                  <span className="title-icon">❓</span>
                  {t('ai.quickQuestions')}
                </h4>
                <div className="quick-questions">
                  <button 
                    className="quick-question"
                    onClick={() => handleQuickAction({ 
                      type: 'chat', 
                      message: t('ai.whereToStart') 
                    })}
                  >
                    {t('ai.whereToStart')}
                  </button>
                  <button 
                    className="quick-question"
                    onClick={() => handleQuickAction({ 
                      type: 'chat', 
                      message: t('ai.whatsImportant') 
                    })}
                  >
                    {t('ai.whatsImportant')}
                  </button>
                  <button 
                    className="quick-question"
                    onClick={() => handleQuickAction({ 
                      type: 'chat', 
                      message: t('ai.howInheritanceTax') 
                    })}
                  >
                    {t('ai.howInheritanceTax')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Chat Tab */}
          {activeTab === 'chat' && (
            <div className="chat-content">
              <div className="chat-messages" ref={chatRef}>
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`chat-message ${msg.type}`}>
                    {msg.type === 'assistant' && (
                      <div className="message-avatar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                        </svg>
                      </div>
                    )}
                    <div className="message-bubble">
                      {msg.message.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < msg.message.split('\n').length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="chat-message assistant">
                    <div className="message-avatar">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                      </svg>
                    </div>
                    <div className="message-bubble typing">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  </div>
                )}
              </div>
              <div className="chat-input-container">
                <input
                  type="text"
                  className="chat-input"
                  placeholder={t('ai.askQuestion')}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  className="chat-send"
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Legal Tab */}
          {activeTab === 'legal' && (
            <div className="legal-content">
              <p className="legal-intro">
                {t('ai.glossary')}
              </p>
              <div className="legal-concepts">
                {legalConcepts.map((concept, index) => (
                  <details key={index} className="legal-concept">
                    <summary className="concept-term">
                      <span className="concept-icon">⚖️</span>
                      {concept.term}
                      <svg className="concept-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </summary>
                    <p className="concept-explanation">{concept.explanation}</p>
                  </details>
                ))}
              </div>
              <div className="legal-disclaimer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span>
                  {t('legal.disclaimer')}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AIGuide;
