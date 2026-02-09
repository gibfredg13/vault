import React, { createContext, useContext, useState, useCallback } from 'react';

const AIConfigContext = createContext(null);

export const useAIConfig = () => {
  const context = useContext(AIConfigContext);
  if (!context) {
    throw new Error('useAIConfig must be used within an AIConfigProvider');
  }
  return context;
};

// Default configuration
const defaultConfig = {
  apiKey: '',
  provider: 'gemini', // 'gemini', 'openai', 'anthropic', 'azure', 'custom'
  model: 'gemini-2.0-flash',
  baseUrl: '',
  temperature: 0.7,
  maxTokens: 2048,
  systemPrompt: `You are ING Vault Assistant, a helpful AI that assists users with:
- Understanding legal documents and requirements
- Organizing their digital legacy
- Estate planning guidance
- Dutch legal requirements and compliance
- Document management best practices

Be helpful, concise, and professional. Always recommend consulting with legal professionals for specific legal advice.`,
  guardrails: {
    enabled: true,
    blockPersonalAdvice: true,
    blockFinancialAdvice: true,
    blockMedicalAdvice: true,
    requireDisclaimer: true,
    maxResponseLength: 500,
    blockedTopics: ['investment advice', 'medical diagnosis', 'legal representation'],
    customRules: '',
  },
  contextSettings: {
    includeUserProgress: true,
    includeDocumentTypes: true,
    includeDutchLaw: true,
    customContext: '',
  },
  // Dashboard customization settings
  dashboardSettings: {
    // Vault Categories visibility
    categories: {
      legal: { visible: true, icon: '📋', customImage: '' },
      financial: { visible: true, icon: '💰', customImage: '' },
      digital: { visible: true, icon: '💻', customImage: '' },
    },
    // Quick Actions visibility
    quickActions: {
      createWill: { visible: true, icon: '📝', customImage: '' },
      addInsurance: { visible: true, icon: '🛡️', customImage: '' },
      storePasswords: { visible: true, icon: '🔑', customImage: '' },
      addBeneficiary: { visible: true, icon: '👥', customImage: '' },
    },
    // Advanced Features visibility
    features: {
      aiAssistant: { visible: true, icon: '🤖', customImage: '' },
      financialTools: { visible: true, icon: '📊', customImage: '' },
      familyVault: { visible: true, icon: '👨‍👩‍👧‍👦', customImage: '' },
      securityCenter: { visible: true, icon: '🔐', customImage: '' },
      professionalNetwork: { visible: true, icon: '👔', customImage: '' },
      ingIntegration: { visible: true, icon: '🏦', customImage: '' },
      emailIntegration: { visible: true, icon: '📧', customImage: '' },
      digitalAssets: { visible: true, icon: '💎', customImage: '' },
      eidasWallet: { visible: true, icon: '🇪🇺', customImage: '' },
      premium: { visible: true, icon: '⭐', customImage: '' },
    },
    // Section visibility
    sections: {
      welcomeHeader: true,
      securityBanner: true,
      vaultCategories: true,
      quickActions: true,
      featuresHub: true,
      tips: true,
      recentActivity: true,
    },
  },
  isConfigured: false,
  lastTested: null,
  testStatus: null, // 'success', 'error', null
  // Chat logs and token usage
  chatLogs: [],
  tokenUsage: {
    totalInputTokens: 0,
    totalOutputTokens: 0,
    totalTokens: 0,
    sessionCount: 0,
  },
  // Custom content-aware responses
  customResponses: [
    {
      id: 1,
      keywords: ['will', 'testament', 'last will'],
      response: 'Creating a legally binding Last Will and Testament is a premium feature. Please upgrade to our Premium plan to access professional will creation with legal guidance.',
      isActive: true,
      category: 'premium',
    },
    {
      id: 2,
      keywords: ['notary', 'notaris', 'notarize'],
      response: 'Notary services are available through our Professional Network. This is a premium feature that connects you with certified notaries in the Netherlands.',
      isActive: true,
      category: 'premium',
    },
    {
      id: 3,
      keywords: ['insurance', 'verzekering', 'policy', 'policies'],
      response: '🔒 Insurance document management is a premium feature. Upgrade to securely store and organize all your insurance policies with automated renewal reminders.',
      isActive: true,
      category: 'premium',
    },
  ],
};

// Available AI providers and models
export const AI_PROVIDERS = {
  gemini: {
    name: 'Google Gemini',
    models: [
      { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Latest fast model' },
      { id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash Lite', description: 'Lightweight & fast' },
      { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', description: 'Best for complex tasks' },
      { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', description: 'Fast & versatile' },
      { id: 'gemini-1.5-flash-8b', name: 'Gemini 1.5 Flash 8B', description: 'Efficient smaller model' },
    ],
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
  },
  openai: {
    name: 'OpenAI',
    models: [
      { id: 'gpt-4', name: 'GPT-4', description: 'Most capable model' },
      { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Faster, cheaper GPT-4' },
      { id: 'gpt-4o', name: 'GPT-4o', description: 'Optimized for speed' },
      { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: 'Fast and affordable' },
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and economical' },
    ],
    baseUrl: 'https://api.openai.com/v1',
  },
  anthropic: {
    name: 'Anthropic',
    models: [
      { id: 'claude-3-opus-20240229', name: 'Claude 3 Opus', description: 'Most powerful' },
      { id: 'claude-3-sonnet-20240229', name: 'Claude 3 Sonnet', description: 'Balanced performance' },
      { id: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku', description: 'Fast and compact' },
      { id: 'claude-3-5-sonnet-20241022', name: 'Claude 3.5 Sonnet', description: 'Latest Sonnet' },
    ],
    baseUrl: 'https://api.anthropic.com/v1',
  },
  azure: {
    name: 'Azure OpenAI',
    models: [
      { id: 'gpt-4', name: 'GPT-4', description: 'Azure-hosted GPT-4' },
      { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Azure-hosted GPT-4 Turbo' },
      { id: 'gpt-35-turbo', name: 'GPT-3.5 Turbo', description: 'Azure-hosted GPT-3.5' },
    ],
    baseUrl: '', // User must provide
  },
  custom: {
    name: 'Custom Endpoint',
    models: [
      { id: 'custom', name: 'Custom Model', description: 'User-specified model' },
    ],
    baseUrl: '',
  },
};

export const AIConfigProvider = ({ children }) => {
  // Try to load from localStorage
  const loadConfig = () => {
    try {
      const saved = localStorage.getItem('ing-vault-ai-config');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultConfig, ...parsed };
      }
    } catch (e) {
      console.error('Failed to load AI config:', e);
    }
    return defaultConfig;
  };

  const [config, setConfig] = useState(loadConfig);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Save config to localStorage
  const saveConfig = useCallback((newConfig) => {
    setConfig(prevConfig => {
      const updated = { ...prevConfig, ...newConfig };
      try {
        // Don't save API key to localStorage in production - this is for demo only
        localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save AI config:', e);
      }
      return updated;
    });
  }, []);

  // Update specific config fields
  const updateConfig = useCallback((updates) => {
    saveConfig(updates);
  }, [saveConfig]);

  // Update guardrails
  const updateGuardrails = useCallback((guardrailUpdates) => {
    setConfig(prevConfig => {
      const updated = {
        ...prevConfig,
        guardrails: { ...prevConfig.guardrails, ...guardrailUpdates },
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Update context settings
  const updateContextSettings = useCallback((contextUpdates) => {
    setConfig(prevConfig => {
      const updated = {
        ...prevConfig,
        contextSettings: { ...prevConfig.contextSettings, ...contextUpdates },
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Update dashboard settings
  const updateDashboardSettings = useCallback((dashboardUpdates) => {
    setConfig(prevConfig => {
      const updated = {
        ...prevConfig,
        dashboardSettings: { 
          ...prevConfig.dashboardSettings, 
          ...dashboardUpdates,
          categories: { ...prevConfig.dashboardSettings?.categories, ...dashboardUpdates?.categories },
          quickActions: { ...prevConfig.dashboardSettings?.quickActions, ...dashboardUpdates?.quickActions },
          features: { ...prevConfig.dashboardSettings?.features, ...dashboardUpdates?.features },
          sections: { ...prevConfig.dashboardSettings?.sections, ...dashboardUpdates?.sections },
        },
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Deep update for nested dashboard settings
  const updateDashboardItem = useCallback((section, itemKey, updates) => {
    setConfig(prevConfig => {
      const currentSection = prevConfig.dashboardSettings?.[section] || {};
      const currentItem = currentSection[itemKey] || {};
      const updated = {
        ...prevConfig,
        dashboardSettings: {
          ...prevConfig.dashboardSettings,
          [section]: {
            ...currentSection,
            [itemKey]: { ...currentItem, ...updates },
          },
        },
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Update section visibility
  const updateSectionVisibility = useCallback((sectionKey, visible) => {
    setConfig(prevConfig => {
      const currentSections = prevConfig.dashboardSettings?.sections || {};
      const updated = {
        ...prevConfig,
        dashboardSettings: {
          ...prevConfig.dashboardSettings,
          sections: {
            ...currentSections,
            [sectionKey]: visible,
          },
        },
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Add chat log entry
  const addChatLog = useCallback((question, answer, tokenInfo = {}, origin = 'user-chat') => {
    console.log('📝 Adding chat log:', { origin, question: question.substring(0, 50) + '...', tokens: tokenInfo.totalTokens });

    setConfig(prevConfig => {
      const logEntry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        question,
        answer,
        inputTokens: tokenInfo.inputTokens || 0,
        outputTokens: tokenInfo.outputTokens || 0,
        totalTokens: tokenInfo.totalTokens || 0,
        model: prevConfig.model,
        provider: prevConfig.provider,
        origin: origin,
      };

      const currentLogs = prevConfig.chatLogs || [];
      const currentUsage = prevConfig.tokenUsage || { totalInputTokens: 0, totalOutputTokens: 0, totalTokens: 0, sessionCount: 0 };

      const newLogs = [...currentLogs, logEntry].slice(-100);
      const newUsage = {
        totalInputTokens: currentUsage.totalInputTokens + (tokenInfo.inputTokens || 0),
        totalOutputTokens: currentUsage.totalOutputTokens + (tokenInfo.outputTokens || 0),
        totalTokens: currentUsage.totalTokens + (tokenInfo.totalTokens || 0),
        sessionCount: currentUsage.sessionCount + 1,
      };

      console.log('📊 New log count:', newLogs.length, 'Total sessions:', newUsage.sessionCount);

      const updated = {
        ...prevConfig,
        chatLogs: newLogs,
        tokenUsage: newUsage,
      };
      localStorage.setItem('ing-vault-ai-config', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Clear chat logs
  const clearChatLogs = useCallback(() => {
    saveConfig({
      chatLogs: [],
      tokenUsage: {
        totalInputTokens: 0,
        totalOutputTokens: 0,
        totalTokens: 0,
        sessionCount: 0,
      },
    });
  }, [saveConfig]);

  // Test API connection
  const testConnection = useCallback(async () => {
    if (!config.apiKey) {
      return { success: false, error: 'API key is required' };
    }

    try {
      let response;
      const testMessage = 'Say "Connection successful" in exactly those words.';

      if (config.provider === 'gemini') {
        response = await fetch(
          `${AI_PROVIDERS.gemini.baseUrl}/models/${config.model}:generateContent?key=${config.apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: testMessage }] }],
              generationConfig: {
                maxOutputTokens: 50,
              },
            }),
          }
        );
      } else if (config.provider === 'openai' || config.provider === 'azure') {
        const baseUrl = config.provider === 'azure' && config.baseUrl 
          ? config.baseUrl 
          : AI_PROVIDERS.openai.baseUrl;

        response = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
          },
          body: JSON.stringify({
            model: config.model,
            messages: [{ role: 'user', content: testMessage }],
            max_tokens: 50,
          }),
        });
      } else if (config.provider === 'anthropic') {
        response = await fetch(`${AI_PROVIDERS.anthropic.baseUrl}/messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': config.apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: config.model,
            max_tokens: 50,
            messages: [{ role: 'user', content: testMessage }],
          }),
        });
      } else if (config.provider === 'custom' && config.baseUrl) {
        response = await fetch(`${config.baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
          },
          body: JSON.stringify({
            model: config.model,
            messages: [{ role: 'user', content: testMessage }],
            max_tokens: 50,
          }),
        });
      } else {
        return { success: false, error: 'Invalid provider configuration' };
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const result = { 
        success: true, 
        response: data,
        timestamp: new Date().toISOString(),
      };

      saveConfig({ 
        lastTested: result.timestamp, 
        testStatus: 'success',
        isConfigured: true,
      });

      return result;
    } catch (error) {
      const result = { 
        success: false, 
        error: error.message,
        timestamp: new Date().toISOString(),
      };

      saveConfig({ 
        lastTested: result.timestamp, 
        testStatus: 'error',
      });

      return result;
    }
  }, [config, saveConfig]);

  // Send message to AI (for use by AIAssistant)
  const sendMessage = useCallback(async (userMessage, conversationHistory = []) => {
    if (!config.isConfigured || !config.apiKey) {
      return { 
        success: false, 
        error: 'AI is not configured. Please contact an administrator.',
      };
    }

    try {
      // Build system prompt with guardrails
      let systemPrompt = config.systemPrompt;

      if (config.guardrails.enabled) {
        systemPrompt += '\n\n--- GUARDRAILS ---';
        
        if (config.guardrails.blockPersonalAdvice) {
          systemPrompt += '\n- Do not provide personal legal, financial, or medical advice.';
        }
        if (config.guardrails.requireDisclaimer) {
          systemPrompt += '\n- Include appropriate disclaimers when discussing legal or financial topics.';
        }
        if (config.guardrails.blockedTopics.length > 0) {
          systemPrompt += `\n- Avoid discussing: ${config.guardrails.blockedTopics.join(', ')}.`;
        }
        if (config.guardrails.customRules) {
          systemPrompt += `\n- Additional rules: ${config.guardrails.customRules}`;
        }
        if (config.guardrails.maxResponseLength) {
          systemPrompt += `\n- Keep responses concise, under ${config.guardrails.maxResponseLength} words.`;
        }
      }

      if (config.contextSettings.customContext) {
        systemPrompt += `\n\n--- ADDITIONAL CONTEXT ---\n${config.contextSettings.customContext}`;
      }

      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage },
      ];

      let response;

      if (config.provider === 'gemini') {
        // Convert messages to Gemini format
        const geminiContents = [];
        
        // Add system instruction as first user message context
        geminiContents.push({
          role: 'user',
          parts: [{ text: `System Instructions: ${systemPrompt}\n\nNow, please respond to the following conversation:` }],
        });
        geminiContents.push({
          role: 'model',
          parts: [{ text: 'Understood. I will follow these instructions.' }],
        });

        // Add conversation history
        conversationHistory.forEach(msg => {
          geminiContents.push({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
          });
        });

        // Add current user message
        geminiContents.push({
          role: 'user',
          parts: [{ text: userMessage }],
        });

        response = await fetch(
          `${AI_PROVIDERS.gemini.baseUrl}/models/${config.model}:generateContent?key=${config.apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: geminiContents,
              generationConfig: {
                maxOutputTokens: config.maxTokens,
                temperature: config.temperature,
              },
            }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
        return {
          success: true,
          message: responseText,
          usage: data.usageMetadata,
        };

      } else if (config.provider === 'openai' || config.provider === 'azure' || config.provider === 'custom') {
        const baseUrl = config.baseUrl || AI_PROVIDERS.openai.baseUrl;

        response = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
          },
          body: JSON.stringify({
            model: config.model,
            messages,
            max_tokens: config.maxTokens,
            temperature: config.temperature,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return {
          success: true,
          message: data.choices[0].message.content,
          usage: data.usage,
        };

      } else if (config.provider === 'anthropic') {
        response = await fetch(`${AI_PROVIDERS.anthropic.baseUrl}/messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': config.apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: config.model,
            max_tokens: config.maxTokens,
            system: systemPrompt,
            messages: [
              ...conversationHistory,
              { role: 'user', content: userMessage },
            ],
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return {
          success: true,
          message: data.content[0].text,
          usage: data.usage,
        };
      }

      return { success: false, error: 'Invalid provider' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [config]);

  // Reset to defaults
  const resetConfig = useCallback(() => {
    setConfig(defaultConfig);
    localStorage.removeItem('ing-vault-ai-config');
  }, []);

  // Admin authentication (simple password for demo)
  const authenticateAdmin = useCallback((password) => {
    // In production, this would be a proper auth system
    const adminPassword = 'password'; // Demo password
    const isValid = password === adminPassword;
    setIsAdminAuthenticated(isValid);
    return isValid;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
  }, []);

  return (
    <AIConfigContext.Provider
      value={{
        config,
        updateConfig,
        updateGuardrails,
        updateContextSettings,
        updateDashboardSettings,
        updateDashboardItem,
        updateSectionVisibility,
        addChatLog,
        clearChatLogs,
        testConnection,
        sendMessage,
        resetConfig,
        isAdminAuthenticated,
        authenticateAdmin,
        logoutAdmin,
        AI_PROVIDERS,
      }}
    >
      {children}
    </AIConfigContext.Provider>
  );
};

export default AIConfigContext;
