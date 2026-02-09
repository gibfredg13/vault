import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useVault } from '../../context/VaultContext';
import { useAIConfig } from '../../context/AIConfigContext';
import './AIAssistant.css';

const AIAssistant = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const { documents, getOverallProgress } = useVault();
  const { config, sendMessage: sendAIMessage, addChatLog } = useAIConfig();
  const [activeView, setActiveView] = useState('chat');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      message: language === 'nl' 
        ? 'Hallo! Ik ben uw ING Vault Assistent. Ik kan u helpen met het begrijpen van juridische documenten, ontbrekende items identificeren en uw estate planning optimaliseren. Hoe kan ik u vandaag helpen?'
        : 'Hello! I\'m your ING Vault Assistant. I can help you understand legal documents, identify missing items, and optimize your estate planning. How can I help you today?',
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const progress = getOverallProgress();

  // Calculate missing documents
  const getMissingDocuments = () => {
    const missing = [];
    const critical = ['will', 'powerOfAttorney', 'healthcarePOA', 'lifeInsurance'];
    
    Object.entries(documents.legalDocuments || {}).forEach(([key, doc]) => {
      if (critical.includes(key) && !doc.completed) {
        missing.push({ key, ...doc, priority: 'critical' });
      }
    });
    
    Object.entries(documents.financialDocuments || {}).forEach(([key, doc]) => {
      if (critical.includes(key) && !doc.completed) {
        missing.push({ key, ...doc, priority: 'critical' });
      }
    });

    return missing;
  };

  // Calculate complexity score
  const getComplexityScore = () => {
    const totalDocs = Object.keys(documents.legalDocuments || {}).length +
                      Object.keys(documents.financialDocuments || {}).length +
                      Object.keys(documents.digitalAssets || {}).length;
    
    const completedDocs = Object.values(documents.legalDocuments || {}).filter(d => d.completed).length +
                          Object.values(documents.financialDocuments || {}).filter(d => d.completed).length +
                          Object.values(documents.digitalAssets || {}).filter(d => d.completed).length;
    
    const score = Math.round((completedDocs / totalDocs) * 100);
    
    if (score >= 80) return { score, level: 'excellent', color: '#22C55E' };
    if (score >= 60) return { score, level: 'good', color: '#F59E0B' };
    if (score >= 40) return { score, level: 'fair', color: '#FF6200' };
    return { score, level: 'needs-attention', color: '#EF4444' };
  };

  const complexity = getComplexityScore();
  const missingDocs = getMissingDocuments();

  // Personalized recommendations based on user situation
  const getRecommendations = () => {
    const recommendations = [];
    
    if (missingDocs.length > 0) {
      recommendations.push({
        icon: '⚠️',
        title: t('ai.criticalMissing'),
        description: language === 'nl' 
          ? `U mist ${missingDocs.length} belangrijke documenten. Begin met uw testament.`
          : `You're missing ${missingDocs.length} important documents. Start with your will.`,
        action: '/legal-documents/will',
        priority: 'high',
      });
    }

    if (progress.percentage < 50) {
      recommendations.push({
        icon: '📋',
        title: t('ai.vaultIncomplete'),
        description: language === 'nl'
          ? 'Uw vault is minder dan 50% compleet. Plan een uur om dit te verbeteren.'
          : 'Your vault is less than 50% complete. Schedule an hour to improve this.',
        action: '/dashboard',
        priority: 'medium',
      });
    }

    recommendations.push({
      icon: '👥',
      title: t('ai.verifyBeneficiaries'),
      description: language === 'nl'
        ? 'Het is tijd om te controleren of de contactgegevens van uw begunstigden nog actueel zijn.'
        : 'It\'s time to verify your beneficiaries\' contact information is still current.',
      action: '/succession',
      priority: 'medium',
    });

    recommendations.push({
      icon: '🔐',
      title: t('ai.digitalSecurity'),
      description: language === 'nl'
        ? 'Overweeg om uw 2FA backup codes en authenticator sleutels op te slaan.'
        : 'Consider storing your 2FA backup codes and authenticator keys.',
      action: '/digital-assets/authenticatorKeys',
      priority: 'low',
    });

    return recommendations;
  };

  const recommendations = getRecommendations();

  // Quick action wizards
  const wizards = [
    {
      id: 'will',
      icon: '📜',
      title: t('ai.createWill'),
      steps: 5,
      time: '15 min',
    },
    {
      id: 'beneficiaries',
      icon: '👥',
      title: t('ai.setupBeneficiaries'),
      steps: 3,
      time: '10 min',
    },
    {
      id: 'digital-legacy',
      icon: '💻',
      title: t('ai.digitalLegacy'),
      steps: 4,
      time: '20 min',
    },
    {
      id: 'insurance-review',
      icon: '🛡️',
      title: t('ai.reviewInsurance'),
      steps: 3,
      time: '10 min',
    },
  ];

  // Plain language explanations
  const legalTerms = {
    'executor': {
      nl: 'De persoon die uw testament uitvoert en uw nalatenschap beheert.',
      en: 'The person who carries out your will and manages your estate.',
    },
    'beneficiary': {
      nl: 'Iemand die iets ontvangt uit uw nalatenschap, zoals geld of bezittingen.',
      en: 'Someone who receives something from your estate, like money or property.',
    },
    'power of attorney': {
      nl: 'Een document dat iemand toestaat namens u beslissingen te nemen.',
      en: 'A document that allows someone to make decisions on your behalf.',
    },
    'living will': {
      nl: 'Uw wensen voor medische zorg als u niet meer zelf kunt communiceren.',
      en: 'Your wishes for medical care if you can\'t communicate yourself.',
    },
    'probate': {
      nl: 'Het juridische proces om een nalatenschap te verdelen na overlijden.',
      en: 'The legal process of distributing an estate after death.',
    },
  };

  // Check for custom response matches from admin panel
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

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: inputMessage,
    };

    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Check if AI is configured
    if (config.isConfigured && config.apiKey) {
      try {
        // Build conversation history for context
        const conversationHistory = chatMessages.slice(-6).map(msg => ({
          role: msg.type === 'assistant' ? 'assistant' : 'user',
          content: msg.message,
        }));

        // Build additional context about user's vault
        let contextInfo = '';
        if (config.contextSettings?.includeUserProgress) {
          const progress = getOverallProgress();
          contextInfo += `\n\nUser vault status: ${progress.percentage}% complete (${progress.completed}/${progress.total} documents).`;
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
          }, 'ai-assistant');
        } else {
          const errorMessage = {
            id: Date.now() + 1,
            type: 'assistant',
            message: language === 'nl'
              ? `Er is een fout opgetreden: ${result.error}. Probeer het later opnieuw.`
              : `An error occurred: ${result.error}. Please try again later.`,
          };
          setChatMessages(prev => [...prev, errorMessage]);
        }
      } catch (error) {
        const errorMessage = {
          id: Date.now() + 1,
          type: 'assistant',
          message: language === 'nl'
            ? 'Er is een onverwachte fout opgetreden. Probeer het later opnieuw.'
            : 'An unexpected error occurred. Please try again later.',
        };
        setChatMessages(prev => [...prev, errorMessage]);
      }
    } else {
      // Fallback to demo responses when AI is not configured
      setTimeout(() => {
        // First check for custom responses from admin panel
        const customMatch = checkCustomResponses(inputMessage);
        
        let responseText;
        let origin;
        
        if (customMatch.matched) {
          responseText = customMatch.response;
          origin = 'ai-assistant-custom';
        } else {
          const responses = [
            language === 'nl' 
              ? 'Dat is een goede vraag! Op basis van uw situatie raad ik aan om eerst uw testament te voltooien. (Demo-modus - AI niet geconfigureerd)'
              : 'That\'s a great question! Based on your situation, I recommend completing your will first. (Demo mode - AI not configured)',
            language === 'nl'
              ? 'Ik zie dat u nog geen volmacht heeft ingesteld. Dit is belangrijk voor het geval u niet zelf beslissingen kunt nemen. (Demo-modus)'
              : 'I notice you haven\'t set up a power of attorney yet. This is important in case you can\'t make decisions yourself. (Demo mode)',
            language === 'nl'
              ? 'Uw vault ziet er goed uit! Overweeg om jaarlijks een review te doen om alles actueel te houden. (Demo-modus)'
              : 'Your vault looks good! Consider doing an annual review to keep everything current. (Demo mode)',
          ];
          responseText = responses[Math.floor(Math.random() * responses.length)];
          origin = 'demo-mode';
        }

        const assistantMessage = {
          id: Date.now() + 1,
          type: 'assistant',
          message: responseText,
        };

        setChatMessages(prev => [...prev, assistantMessage]);

        // Log the response with appropriate origin
        addChatLog(inputMessage, responseText, {
          inputTokens: 0,
          outputTokens: 0,
          totalTokens: 0,
        }, origin);
      }, 500);
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="ai-assistant-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ai-assistant-panel">
        <div className="ai-header">
          <div className="ai-header-content">
            <div className="ai-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                <circle cx="7.5" cy="14.5" r="1.5" fill="white"/>
                <circle cx="16.5" cy="14.5" r="1.5" fill="white"/>
              </svg>
            </div>
            <div>
              <h2>{t('ai.title')}</h2>
              <span className="ai-status">
                <span className="status-dot"></span>
                {t('common.online')}
              </span>
            </div>
          </div>
          <button className="close-ai-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="ai-tabs">
          <button 
            className={`ai-tab ${activeView === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveView('overview')}
          >
            {t('ai.overview')}
          </button>
          <button 
            className={`ai-tab ${activeView === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveView('chat')}
          >
            {t('ai.chat')}
          </button>
          <button 
            className={`ai-tab ${activeView === 'wizards' ? 'active' : ''}`}
            onClick={() => setActiveView('wizards')}
          >
            {t('ai.wizards')}
          </button>
          <button 
            className={`ai-tab ${activeView === 'glossary' ? 'active' : ''}`}
            onClick={() => setActiveView('glossary')}
          >
            {t('ai.glossary')}
          </button>
        </div>

        <div className="ai-content">
          {activeView === 'overview' && (
            <div className="ai-overview">
              {/* Complexity Score */}
              <div className="complexity-card">
                <div className="complexity-header">
                  <h3>{t('ai.vaultScore')}</h3>
                  <span className="complexity-badge" style={{ background: complexity.color }}>
                    {complexity.level === 'excellent' ? t('ai.excellent') :
                     complexity.level === 'good' ? t('ai.good') :
                     complexity.level === 'fair' ? t('ai.fair') :
                     t('ai.needsAttention')}
                  </span>
                </div>
                <div className="complexity-score">
                  <div className="score-circle" style={{ '--score-color': complexity.color }}>
                    <svg viewBox="0 0 36 36">
                      <path
                        className="score-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="score-fill"
                        strokeDasharray={`${complexity.score}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        style={{ stroke: complexity.color }}
                      />
                    </svg>
                    <span className="score-value">{complexity.score}</span>
                  </div>
                  <p className="score-description">
                    {t('ai.vaultScore')}
                  </p>
                </div>
              </div>

              {/* Missing Documents */}
              {missingDocs.length > 0 && (
                <div className="missing-docs-card">
                  <h3>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    {t('ai.missingDocuments')}
                  </h3>
                  <ul className="missing-list">
                    {missingDocs.slice(0, 4).map(doc => (
                      <li key={doc.key}>
                        <span className="missing-icon">📄</span>
                        <span>{doc.title}</span>
                        <span className="priority-tag critical">
                          {t('ai.critical')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              <div className="recommendations-card">
                <h3>{t('ai.recommendations')}</h3>
                <div className="recommendations-list">
                  {recommendations.map((rec, idx) => (
                    <div key={idx} className={`recommendation-item priority-${rec.priority}`}>
                      <span className="rec-icon">{rec.icon}</span>
                      <div className="rec-content">
                        <h4>{rec.title}</h4>
                        <p>{rec.description}</p>
                      </div>
                      <button className="rec-action">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'chat' && (
            <div className="ai-chat">
              <div className="chat-messages">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`chat-message ${msg.type}`}>
                    {msg.type === 'assistant' && (
                      <div className="message-avatar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                        </svg>
                      </div>
                    )}
                    <div className="message-content">{msg.message}</div>
                  </div>
                ))}
                {isLoading && (
                  <div className="chat-message assistant">
                    <div className="message-avatar">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
                      </svg>
                    </div>
                    <div className="message-content typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              {!config.isConfigured && (
                <div className="ai-not-configured-notice">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {t('ai.demoModeNotConfigured')}
                </div>
              )}
              <div className="chat-input">
                <input
                  type="text"
                  placeholder={t('ai.askQuestion')}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                  disabled={isLoading}
                />
                <button className="send-btn" onClick={handleSendMessage} disabled={isLoading}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22,2 15,22 11,13 2,9"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {activeView === 'wizards' && (
            <div className="ai-wizards">
              <p className="wizards-intro">
                {t('ai.wizardsIntro')}
              </p>
              <div className="wizards-grid">
                {wizards.map(wizard => (
                  <div key={wizard.id} className="wizard-card">
                    <span className="wizard-icon">{wizard.icon}</span>
                    <h4>{wizard.title}</h4>
                    <div className="wizard-meta">
                      <span>{wizard.steps} {t('ai.steps')}</span>
                      <span>•</span>
                      <span>{wizard.time}</span>
                    </div>
                    <button className="start-wizard-btn">
                      {t('ai.start')}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === 'glossary' && (
            <div className="ai-glossary">
              <p className="glossary-intro">
                {t('ai.glossaryIntro')}
              </p>
              <div className="glossary-list">
                {Object.entries(legalTerms).map(([term, definitions]) => (
                  <div key={term} className="glossary-item">
                    <h4>{term.charAt(0).toUpperCase() + term.slice(1)}</h4>
                    <p>{language === 'nl' ? definitions.nl : definitions.en}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
