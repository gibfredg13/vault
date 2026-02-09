import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAIConfig, AI_PROVIDERS } from '../context/AIConfigContext';
import { useLanguage } from '../context/LanguageContext';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const {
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
    resetConfig,
    isAdminAuthenticated,
    authenticateAdmin,
    logoutAdmin,
  } = useAIConfig();

  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('api');
  const [testResult, setTestResult] = useState(null);
  const [isTesting, setIsTesting] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [testMessage, setTestMessage] = useState('Hello, can you help me understand what documents I need for estate planning in the Netherlands?');
  const [testResponse, setTestResponse] = useState('');
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [logsRefreshKey, setLogsRefreshKey] = useState(0);

  // Local form state
  const [formState, setFormState] = useState({
    apiKey: config.apiKey,
    provider: config.provider,
    model: config.model,
    baseUrl: config.baseUrl,
    temperature: config.temperature,
    maxTokens: config.maxTokens,
    systemPrompt: config.systemPrompt,
  });

  const [guardrailsState, setGuardrailsState] = useState(config.guardrails);
  const [contextState, setContextState] = useState(config.contextSettings);
  const [dashboardState, setDashboardState] = useState(config.dashboardSettings);

  useEffect(() => {
    setFormState({
      apiKey: config.apiKey,
      provider: config.provider,
      model: config.model,
      baseUrl: config.baseUrl,
      temperature: config.temperature,
      maxTokens: config.maxTokens,
      systemPrompt: config.systemPrompt,
    });
    setGuardrailsState(config.guardrails);
    setContextState(config.contextSettings);
    setDashboardState(config.dashboardSettings);
  }, [config]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (authenticateAdmin(password)) {
      setLoginError('');
    } else {
      setLoginError('Invalid password');
    }
    setPassword('');
  };

  const handleSaveApiConfig = () => {
    updateConfig(formState);
    setTestResult({ type: 'success', message: 'Configuration saved successfully!' });
    setTimeout(() => setTestResult(null), 3000);
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    
    // Temporarily update config for testing
    updateConfig(formState);
    
    const result = await testConnection();
    
    if (result.success) {
      setTestResult({ type: 'success', message: 'Connection successful! API is working correctly.' });
    } else {
      setTestResult({ type: 'error', message: `Connection failed: ${result.error}` });
    }
    
    setIsTesting(false);
  };

  const handleSendTestMessage = async () => {
    setIsSendingTest(true);
    setTestResponse('');

    // Ensure config is saved first
    updateConfig(formState);
    updateGuardrails(guardrailsState);
    updateContextSettings(contextState);

    try {
      // Use fetch directly for testing
      const systemPrompt = buildTestSystemPrompt();
      let response;

      if (formState.provider === 'gemini') {
        // Gemini API format
        const geminiContents = [
          {
            role: 'user',
            parts: [{ text: `System Instructions: ${systemPrompt}\n\nNow, please respond to the following:` }],
          },
          {
            role: 'model',
            parts: [{ text: 'Understood. I will follow these instructions.' }],
          },
          {
            role: 'user',
            parts: [{ text: testMessage }],
          },
        ];

        response = await fetch(
          `${AI_PROVIDERS.gemini.baseUrl}/models/${formState.model}:generateContent?key=${formState.apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: geminiContents,
              generationConfig: {
                maxOutputTokens: formState.maxTokens,
                temperature: formState.temperature,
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
        setTestResponse(responseText);

        // Log the test message
        addChatLog(testMessage, responseText, {
          inputTokens: data.usageMetadata?.promptTokenCount || 0,
          outputTokens: data.usageMetadata?.candidatesTokenCount || 0,
          totalTokens: data.usageMetadata?.totalTokenCount || 0,
        }, 'admin-test');

      } else if (formState.provider === 'openai' || formState.provider === 'azure' || formState.provider === 'custom') {
        const baseUrl = formState.baseUrl || AI_PROVIDERS.openai.baseUrl;

        response = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${formState.apiKey}`,
          },
          body: JSON.stringify({
            model: formState.model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: testMessage },
            ],
            max_tokens: formState.maxTokens,
            temperature: formState.temperature,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.choices[0].message.content;
        setTestResponse(responseText);

        // Log the test message
        addChatLog(testMessage, responseText, {
          inputTokens: data.usage?.prompt_tokens || 0,
          outputTokens: data.usage?.completion_tokens || 0,
          totalTokens: data.usage?.total_tokens || 0,
        }, 'admin-test');

      } else if (formState.provider === 'anthropic') {
        response = await fetch(`${AI_PROVIDERS.anthropic.baseUrl}/messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': formState.apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: formState.model,
            max_tokens: formState.maxTokens,
            system: systemPrompt,
            messages: [{ role: 'user', content: testMessage }],
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.content[0].text;
        setTestResponse(responseText);

        // Log the test message
        addChatLog(testMessage, responseText, {
          inputTokens: data.usage?.input_tokens || 0,
          outputTokens: data.usage?.output_tokens || 0,
          totalTokens: (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0),
        }, 'admin-test');
      }
    } catch (error) {
      setTestResponse(`Error: ${error.message}`);
    }

    setIsSendingTest(false);
  };

  const buildTestSystemPrompt = () => {
    let prompt = formState.systemPrompt;

    if (guardrailsState.enabled) {
      prompt += '\n\n--- GUARDRAILS ---';
      if (guardrailsState.blockPersonalAdvice) {
        prompt += '\n- Do not provide personal legal, financial, or medical advice.';
      }
      if (guardrailsState.blockFinancialAdvice) {
        prompt += '\n- Do not provide specific financial or investment advice.';
      }
      if (guardrailsState.blockMedicalAdvice) {
        prompt += '\n- Do not provide medical diagnoses or treatment advice.';
      }
      if (guardrailsState.requireDisclaimer) {
        prompt += '\n- Include appropriate disclaimers when discussing sensitive topics.';
      }
      if (guardrailsState.blockedTopics.length > 0) {
        prompt += `\n- Avoid discussing: ${guardrailsState.blockedTopics.join(', ')}.`;
      }
      if (guardrailsState.customRules) {
        prompt += `\n- Additional rules: ${guardrailsState.customRules}`;
      }
      if (guardrailsState.maxResponseLength) {
        prompt += `\n- Keep responses concise, under ${guardrailsState.maxResponseLength} words.`;
      }
    }

    if (contextState.customContext) {
      prompt += `\n\n--- ADDITIONAL CONTEXT ---\n${contextState.customContext}`;
    }

    return prompt;
  };

  const handleSaveGuardrails = () => {
    updateGuardrails(guardrailsState);
    setTestResult({ type: 'success', message: 'Guardrails saved successfully!' });
    setTimeout(() => setTestResult(null), 3000);
  };

  const handleSaveContext = () => {
    updateContextSettings(contextState);
    setTestResult({ type: 'success', message: 'Context settings saved successfully!' });
    setTimeout(() => setTestResult(null), 3000);
  };

  const handleSaveDashboard = () => {
    updateDashboardSettings(dashboardState);
    setTestResult({ type: 'success', message: 'Dashboard settings saved successfully!' });
    setTimeout(() => setTestResult(null), 3000);
  };

  const handleDashboardItemChange = (section, itemKey, field, value) => {
    setDashboardState(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [itemKey]: {
          ...prev[section]?.[itemKey],
          [field]: value,
        },
      },
    }));
  };

  const handleSectionToggle = (sectionKey, value) => {
    setDashboardState(prev => ({
      ...prev,
      sections: {
        ...prev.sections,
        [sectionKey]: value,
      },
    }));
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all AI configuration to defaults? This cannot be undone.')) {
      resetConfig();
      setTestResult({ type: 'success', message: 'Configuration reset to defaults.' });
      setTimeout(() => setTestResult(null), 3000);
    }
  };

  const handleAddBlockedTopic = () => {
    const topic = prompt('Enter a topic to block:');
    if (topic && topic.trim()) {
      setGuardrailsState(prev => ({
        ...prev,
        blockedTopics: [...prev.blockedTopics, topic.trim()],
      }));
    }
  };

  const handleRemoveBlockedTopic = (index) => {
    setGuardrailsState(prev => ({
      ...prev,
      blockedTopics: prev.blockedTopics.filter((_, i) => i !== index),
    }));
  };

  // Emoji picker options
  const emojiOptions = ['📋', '💰', '💻', '📝', '🛡️', '🔑', '👥', '🤖', '📊', '👨‍👩‍👧‍👦', '🔐', '👔', '🏦', '📧', '💎', '🇪🇺', '⭐', '📁', '🏠', '💼', '📱', '🌐', '🔒', '💡', '🎯', '✨', '🚀', '💳', '🏛️', '⚖️'];

  // Item definitions for the dashboard
  const categoryItems = {
    legal: { label: 'Legal Documents', defaultIcon: '📋' },
    financial: { label: 'Financial Documents', defaultIcon: '💰' },
    digital: { label: 'Digital Assets', defaultIcon: '💻' },
  };

  const quickActionItems = {
    createWill: { label: 'Create Will', defaultIcon: '📝' },
    addInsurance: { label: 'Add Insurance', defaultIcon: '🛡️' },
    storePasswords: { label: 'Store Passwords', defaultIcon: '🔑' },
    addBeneficiary: { label: 'Add Beneficiary', defaultIcon: '👥' },
  };

  const featureItems = {
    aiAssistant: { label: 'AI Assistant', defaultIcon: '🤖' },
    financialTools: { label: 'Financial Tools', defaultIcon: '📊' },
    familyVault: { label: 'Family Vault', defaultIcon: '👨‍👩‍👧‍👦' },
    securityCenter: { label: 'Security Center', defaultIcon: '🔐' },
    professionalNetwork: { label: 'Professional Network', defaultIcon: '👔' },
    ingIntegration: { label: 'ING Integration', defaultIcon: '🏦' },
    emailIntegration: { label: 'Email Integration', defaultIcon: '📧' },
    digitalAssets: { label: 'Digital Assets', defaultIcon: '💎' },
    eidasWallet: { label: 'eIDAS Wallet', defaultIcon: '🇪🇺' },
    premium: { label: 'Premium Features', defaultIcon: '⭐' },
  };

  const sectionItems = {
    welcomeHeader: { label: 'Welcome Header' },
    securityBanner: { label: 'Security Banner' },
    vaultCategories: { label: 'Vault Categories Section' },
    quickActions: { label: 'Quick Actions Section' },
    featuresHub: { label: 'Features Hub Section' },
    tips: { label: 'Tips Section' },
    recentActivity: { label: 'Recent Activity Section' },
  };

  // Login screen
  if (!isAdminAuthenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login-card">
          <div className="admin-login-header">
            <div className="admin-lock-icon">🔐</div>
            <h1>Admin Access</h1>
            <p>Enter your administrator password to continue</p>
          </div>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
              />
            </div>
            {loginError && <div className="login-error">{loginError}</div>}
            <button type="submit" className="btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
              </svg>
              Access Admin Panel
            </button>
          </form>
          <button className="back-link" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-left">
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </button>
          <h1>
            <span className="admin-icon">⚙️</span>
            AI Configuration Panel
          </h1>
        </div>
        <div className="admin-header-right">
          <span className="admin-status">
            {config.isConfigured ? (
              <><span className="status-dot success"></span> Configured</>
            ) : (
              <><span className="status-dot warning"></span> Not Configured</>
            )}
          </span>
          <button className="logout-btn" onClick={logoutAdmin}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* Notification */}
      {testResult && (
        <div className={`admin-notification ${testResult.type}`}>
          {testResult.type === 'success' ? '✓' : '✕'} {testResult.message}
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0110 0v4"/>
          </svg>
          API Configuration
        </button>
        <button 
          className={`admin-tab ${activeTab === 'test' ? 'active' : ''}`}
          onClick={() => setActiveTab('test')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
          </svg>
          Test Bot
        </button>
        <button 
          className={`admin-tab ${activeTab === 'guardrails' ? 'active' : ''}`}
          onClick={() => setActiveTab('guardrails')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Guardrails
        </button>
        <button 
          className={`admin-tab ${activeTab === 'context' ? 'active' : ''}`}
          onClick={() => setActiveTab('context')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10,9 9,9 8,9"/>
          </svg>
          Context & Prompts
        </button>
        <button 
          className={`admin-tab ${activeTab === 'responses' ? 'active' : ''}`}
          onClick={() => setActiveTab('responses')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
          </svg>
          Custom Responses
          {config.customResponses?.length > 0 && (
            <span className="tab-badge">{config.customResponses.filter(r => r.isActive).length}</span>
          )}
        </button>
        <button 
          className={`admin-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7"/>
            <rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/>
          </svg>
          Dashboard Customization
        </button>
        <button 
          className={`admin-tab ${activeTab === 'logs' ? 'active' : ''}`}
          onClick={() => setActiveTab('logs')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
          </svg>
          Chat Logs
          {config.chatLogs?.length > 0 && (
            <span className="tab-badge">{config.chatLogs.length}</span>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="admin-content">
        {/* API Configuration Tab */}
        {activeTab === 'api' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>API Configuration</h2>
              <p>Configure your AI provider and API credentials</p>
            </div>

            <div className="config-grid">
              {/* Provider Selection */}
              <div className="config-card">
                <h3>AI Provider</h3>
                <div className="provider-options">
                  {Object.entries(AI_PROVIDERS).map(([key, provider]) => (
                    <label 
                      key={key} 
                      className={`provider-option ${formState.provider === key ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="provider"
                        value={key}
                        checked={formState.provider === key}
                        onChange={(e) => setFormState(prev => ({ 
                          ...prev, 
                          provider: e.target.value,
                          model: AI_PROVIDERS[e.target.value].models[0].id,
                          baseUrl: AI_PROVIDERS[e.target.value].baseUrl,
                        }))}
                      />
                      <span className="provider-name">{provider.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Model Selection */}
              <div className="config-card">
                <h3>Model</h3>
                <select
                  value={formState.model}
                  onChange={(e) => setFormState(prev => ({ ...prev, model: e.target.value }))}
                  className="model-select"
                >
                  {AI_PROVIDERS[formState.provider]?.models.map(model => (
                    <option key={model.id} value={model.id}>
                      {model.name} - {model.description}
                    </option>
                  ))}
                </select>
              </div>

              {/* API Key */}
              <div className="config-card full-width">
                <h3>API Key</h3>
                <div className="api-key-input">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={formState.apiKey}
                    onChange={(e) => setFormState(prev => ({ ...prev, apiKey: e.target.value }))}
                    placeholder="Enter your API key"
                  />
                  <button 
                    type="button" 
                    className="toggle-visibility"
                    onClick={() => setShowApiKey(!showApiKey)}
                  >
                    {showApiKey ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                <p className="config-hint">
                  Your API key is stored locally and used to authenticate with the AI provider.
                </p>
              </div>

              {/* Base URL (for Azure/Custom) */}
              {(formState.provider === 'azure' || formState.provider === 'custom') && (
                <div className="config-card full-width">
                  <h3>Base URL</h3>
                  <input
                    type="text"
                    value={formState.baseUrl}
                    onChange={(e) => setFormState(prev => ({ ...prev, baseUrl: e.target.value }))}
                    placeholder="https://your-endpoint.openai.azure.com/openai/deployments/your-model"
                  />
                  <p className="config-hint">
                    {formState.provider === 'azure' 
                      ? 'Enter your Azure OpenAI endpoint URL'
                      : 'Enter the base URL for your custom API endpoint'}
                  </p>
                </div>
              )}

              {/* Temperature */}
              <div className="config-card">
                <h3>Temperature</h3>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={formState.temperature}
                    onChange={(e) => setFormState(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                  />
                  <span className="slider-value">{formState.temperature}</span>
                </div>
                <p className="config-hint">
                  Lower = more focused, Higher = more creative
                </p>
              </div>

              {/* Max Tokens */}
              <div className="config-card">
                <h3>Max Tokens</h3>
                <input
                  type="number"
                  min="100"
                  max="8000"
                  value={formState.maxTokens}
                  onChange={(e) => setFormState(prev => ({ ...prev, maxTokens: parseInt(e.target.value) }))}
                />
                <p className="config-hint">
                  Maximum length of AI responses (100-8000)
                </p>
              </div>
            </div>

            <div className="section-actions">
              <button className="btn-secondary" onClick={handleTestConnection} disabled={isTesting}>
                {isTesting ? (
                  <><span className="spinner"></span> Testing...</>
                ) : (
                  <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                  </svg> Test Connection</>
                )}
              </button>
              <button className="btn-primary" onClick={handleSaveApiConfig}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                  <polyline points="17,21 17,13 7,13 7,21"/>
                  <polyline points="7,3 7,8 15,8"/>
                </svg>
                Save Configuration
              </button>
            </div>
          </div>
        )}

        {/* Test Bot Tab */}
        {activeTab === 'test' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Test AI Bot</h2>
              <p>Send a test message to verify your configuration and see how the bot responds</p>
            </div>

            <div className="test-container">
              <div className="test-input-section">
                <h3>Test Message</h3>
                <textarea
                  value={testMessage}
                  onChange={(e) => setTestMessage(e.target.value)}
                  placeholder="Enter a test message..."
                  rows={4}
                />
                <button 
                  className="btn-primary" 
                  onClick={handleSendTestMessage}
                  disabled={isSendingTest || !formState.apiKey}
                >
                  {isSendingTest ? (
                    <><span className="spinner"></span> Sending...</>
                  ) : (
                    <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                    </svg> Send Test Message</>
                  )}
                </button>
              </div>

              <div className="test-response-section">
                <h3>Bot Response</h3>
                <div className="test-response">
                  {testResponse ? (
                    <div className="response-content">{testResponse}</div>
                  ) : (
                    <div className="response-placeholder">
                      Response will appear here after sending a test message...
                    </div>
                  )}
                </div>
              </div>

              <div className="test-info">
                <h3>Current Configuration</h3>
                <div className="config-summary">
                  <div className="summary-item">
                    <span className="label">Provider:</span>
                    <span className="value">{AI_PROVIDERS[formState.provider]?.name}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Model:</span>
                    <span className="value">{formState.model}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Temperature:</span>
                    <span className="value">{formState.temperature}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Max Tokens:</span>
                    <span className="value">{formState.maxTokens}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Guardrails:</span>
                    <span className="value">{guardrailsState.enabled ? 'Enabled' : 'Disabled'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Last Tested:</span>
                    <span className="value">
                      {config.lastTested 
                        ? new Date(config.lastTested).toLocaleString()
                        : 'Never'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guardrails Tab */}
        {activeTab === 'guardrails' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Guardrails</h2>
              <p>Configure safety rules and content restrictions for the AI assistant</p>
            </div>

            <div className="guardrails-grid">
              {/* Master Toggle */}
              <div className="guardrail-card full-width highlight">
                <div className="guardrail-header">
                  <h3>Enable Guardrails</h3>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={guardrailsState.enabled}
                      onChange={(e) => setGuardrailsState(prev => ({ ...prev, enabled: e.target.checked }))}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <p>When enabled, the AI will follow safety rules and content restrictions</p>
              </div>

              {/* Content Restrictions */}
              <div className="guardrail-card">
                <h3>Content Restrictions</h3>
                <div className="guardrail-options">
                  <label className="guardrail-option">
                    <input
                      type="checkbox"
                      checked={guardrailsState.blockPersonalAdvice}
                      onChange={(e) => setGuardrailsState(prev => ({ ...prev, blockPersonalAdvice: e.target.checked }))}
                      disabled={!guardrailsState.enabled}
                    />
                    <div>
                      <span className="option-title">Block Personal Legal Advice</span>
                      <span className="option-desc">Prevent AI from giving specific legal advice</span>
                    </div>
                  </label>
                  <label className="guardrail-option">
                    <input
                      type="checkbox"
                      checked={guardrailsState.blockFinancialAdvice}
                      onChange={(e) => setGuardrailsState(prev => ({ ...prev, blockFinancialAdvice: e.target.checked }))}
                      disabled={!guardrailsState.enabled}
                    />
                    <div>
                      <span className="option-title">Block Financial Advice</span>
                      <span className="option-desc">Prevent AI from giving investment or financial advice</span>
                    </div>
                  </label>
                  <label className="guardrail-option">
                    <input
                      type="checkbox"
                      checked={guardrailsState.blockMedicalAdvice}
                      onChange={(e) => setGuardrailsState(prev => ({ ...prev, blockMedicalAdvice: e.target.checked }))}
                      disabled={!guardrailsState.enabled}
                    />
                    <div>
                      <span className="option-title">Block Medical Advice</span>
                      <span className="option-desc">Prevent AI from giving medical diagnoses or treatment advice</span>
                    </div>
                  </label>
                  <label className="guardrail-option">
                    <input
                      type="checkbox"
                      checked={guardrailsState.requireDisclaimer}
                      onChange={(e) => setGuardrailsState(prev => ({ ...prev, requireDisclaimer: e.target.checked }))}
                      disabled={!guardrailsState.enabled}
                    />
                    <div>
                      <span className="option-title">Require Disclaimers</span>
                      <span className="option-desc">AI will include disclaimers when discussing sensitive topics</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Response Length */}
              <div className="guardrail-card">
                <h3>Response Length Limit</h3>
                <div className="length-control">
                  <input
                    type="number"
                    min="50"
                    max="2000"
                    value={guardrailsState.maxResponseLength}
                    onChange={(e) => setGuardrailsState(prev => ({ ...prev, maxResponseLength: parseInt(e.target.value) }))}
                    disabled={!guardrailsState.enabled}
                  />
                  <span>words max</span>
                </div>
                <p className="config-hint">Limit the length of AI responses to keep them concise</p>
              </div>

              {/* Blocked Topics */}
              <div className="guardrail-card full-width">
                <h3>Blocked Topics</h3>
                <p className="config-hint">Topics the AI should avoid discussing</p>
                <div className="blocked-topics">
                  {guardrailsState.blockedTopics.map((topic, index) => (
                    <span key={index} className="topic-tag">
                      {topic}
                      <button 
                        onClick={() => handleRemoveBlockedTopic(index)}
                        disabled={!guardrailsState.enabled}
                      >×</button>
                    </span>
                  ))}
                  <button 
                    className="add-topic-btn" 
                    onClick={handleAddBlockedTopic}
                    disabled={!guardrailsState.enabled}
                  >
                    + Add Topic
                  </button>
                </div>
              </div>

              {/* Custom Rules */}
              <div className="guardrail-card full-width">
                <h3>Custom Rules</h3>
                <textarea
                  value={guardrailsState.customRules}
                  onChange={(e) => setGuardrailsState(prev => ({ ...prev, customRules: e.target.value }))}
                  placeholder="Enter any additional rules or restrictions for the AI..."
                  rows={4}
                  disabled={!guardrailsState.enabled}
                />
              </div>
            </div>

            <div className="section-actions">
              <button className="btn-primary" onClick={handleSaveGuardrails}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                  <polyline points="17,21 17,13 7,13 7,21"/>
                  <polyline points="7,3 7,8 15,8"/>
                </svg>
                Save Guardrails
              </button>
            </div>
          </div>
        )}

        {/* Context & Prompts Tab */}
        {activeTab === 'context' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Context & System Prompts</h2>
              <p>Configure the AI's personality, knowledge, and contextual behavior</p>
            </div>

            <div className="context-grid">
              {/* System Prompt */}
              <div className="context-card full-width">
                <h3>System Prompt</h3>
                <p className="config-hint">
                  The base instructions that define how the AI assistant behaves
                </p>
                <textarea
                  value={formState.systemPrompt}
                  onChange={(e) => setFormState(prev => ({ ...prev, systemPrompt: e.target.value }))}
                  placeholder="Enter the system prompt..."
                  rows={10}
                />
              </div>

              {/* Context Options */}
              <div className="context-card">
                <h3>Context Injection</h3>
                <div className="context-options">
                  <label className="context-option">
                    <input
                      type="checkbox"
                      checked={contextState.includeUserProgress}
                      onChange={(e) => setContextState(prev => ({ ...prev, includeUserProgress: e.target.checked }))}
                    />
                    <div>
                      <span className="option-title">Include User Progress</span>
                      <span className="option-desc">AI will know about completed and pending documents</span>
                    </div>
                  </label>
                  <label className="context-option">
                    <input
                      type="checkbox"
                      checked={contextState.includeDocumentTypes}
                      onChange={(e) => setContextState(prev => ({ ...prev, includeDocumentTypes: e.target.checked }))}
                    />
                    <div>
                      <span className="option-title">Include Document Types</span>
                      <span className="option-desc">AI will understand available document categories</span>
                    </div>
                  </label>
                  <label className="context-option">
                    <input
                      type="checkbox"
                      checked={contextState.includeDutchLaw}
                      onChange={(e) => setContextState(prev => ({ ...prev, includeDutchLaw: e.target.checked }))}
                    />
                    <div>
                      <span className="option-title">Include Dutch Legal Context</span>
                      <span className="option-desc">AI will reference Dutch laws and requirements</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Preset Prompts */}
              <div className="context-card">
                <h3>Preset System Prompts</h3>
                <div className="preset-buttons">
                  <button 
                    className="preset-btn"
                    onClick={() => setFormState(prev => ({ 
                      ...prev, 
                      systemPrompt: `You are ING Vault Assistant, a helpful AI that assists users with:
- Understanding legal documents and requirements
- Organizing their digital legacy
- Estate planning guidance
- Dutch legal requirements and compliance
- Document management best practices

Be helpful, concise, and professional. Always recommend consulting with legal professionals for specific legal advice.`
                    }))}
                  >
                    🏦 Default ING Assistant
                  </button>
                  <button 
                    className="preset-btn"
                    onClick={() => setFormState(prev => ({ 
                      ...prev, 
                      systemPrompt: `You are a friendly digital legacy guide for ING Vault. Your goal is to help users understand the importance of organizing their important documents and planning for the future.

Be warm, encouraging, and supportive. Use simple language and avoid legal jargon when possible. Guide users step-by-step through the process of securing their digital legacy.

Focus on:
- Making estate planning feel less overwhelming
- Explaining why each document type matters
- Celebrating progress and small wins
- Providing practical next steps`
                    }))}
                  >
                    😊 Friendly Guide
                  </button>
                  <button 
                    className="preset-btn"
                    onClick={() => setFormState(prev => ({ 
                      ...prev, 
                      systemPrompt: `You are an expert estate planning consultant for ING Vault, with deep knowledge of Dutch inheritance law (erfrecht), civil code (Burgerlijk Wetboek), and European regulations including eIDAS.

Provide detailed, accurate information about:
- Legal requirements for wills and testaments under Dutch law
- Power of attorney (volmacht) regulations
- Healthcare directives and advance decisions
- Digital asset inheritance
- Cross-border estate planning within the EU

Always cite relevant Dutch law articles when applicable. Recommend professional legal consultation for complex matters.`
                    }))}
                  >
                    ⚖️ Legal Expert
                  </button>
                </div>
              </div>

              {/* Custom Context */}
              <div className="context-card full-width">
                <h3>Additional Custom Context</h3>
                <p className="config-hint">
                  Any additional information or context the AI should know about
                </p>
                <textarea
                  value={contextState.customContext}
                  onChange={(e) => setContextState(prev => ({ ...prev, customContext: e.target.value }))}
                  placeholder="Enter additional context, company policies, specific instructions, etc..."
                  rows={6}
                />
              </div>
            </div>

            <div className="section-actions">
              <button className="btn-secondary" onClick={handleReset}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
                Reset All to Defaults
              </button>
              <button className="btn-primary" onClick={() => { handleSaveApiConfig(); handleSaveContext(); }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                  <polyline points="17,21 17,13 7,13 7,21"/>
                  <polyline points="7,3 7,8 15,8"/>
                </svg>
                Save All Settings
              </button>
            </div>
          </div>
        )}

        {/* Custom Responses Tab */}
        {activeTab === 'responses' && (
          <div className="admin-section">
            <div className="section-header-with-refresh">
              <div>
                <h2>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                  </svg>
                  Custom Responses
                </h2>
                <p className="section-description">
                  Define content-aware responses based on keywords. When users ask about specific topics, the AI will return your custom response instead of the default.
                  Perfect for showcasing premium features, redirecting users, or providing specific guidance.
                </p>
              </div>
              <button 
                className="btn-refresh btn-force-reload" 
                onClick={() => {
                  // Force reload by re-reading from localStorage
                  const saved = localStorage.getItem('ing-vault-ai-config');
                  if (saved) {
                    const parsed = JSON.parse(saved);
                    updateConfig({ customResponses: parsed.customResponses || [] });
                  }
                  setTestResult({ type: 'success', message: '✅ Custom responses reloaded! Changes will apply to new chat messages.' });
                  setTimeout(() => setTestResult(null), 3000);
                }}
                title="Force reload custom responses"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 4v6h-6"/>
                  <path d="M1 20v-6h6"/>
                  <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                </svg>
                Force Reload
              </button>
            </div>

            {/* Add New Response */}
            <div className="custom-response-form">
              <h3>➕ Add New Custom Response</h3>
              <div className="response-form-grid">
                <div className="form-group">
                  <label>Keywords (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g., will, testament, last will"
                    id="new-response-keywords"
                    className="response-input"
                  />
                  <span className="form-hint">Enter keywords that trigger this response</span>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select id="new-response-category" className="response-select">
                    <option value="premium">💎 Premium Feature</option>
                    <option value="redirect">🔗 Redirect</option>
                    <option value="info">ℹ️ Information</option>
                    <option value="warning">⚠️ Warning</option>
                    <option value="custom">✏️ Custom</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label>Response Message</label>
                  <textarea
                    id="new-response-message"
                    placeholder="Enter the response message that will be shown when keywords match..."
                    rows={3}
                    className="response-textarea"
                  />
                </div>
                <button
                  className="btn-primary"
                  onClick={() => {
                    const keywords = document.getElementById('new-response-keywords').value;
                    const category = document.getElementById('new-response-category').value;
                    const response = document.getElementById('new-response-message').value;
                    
                    if (!keywords.trim() || !response.trim()) {
                      setTestResult({ type: 'error', message: 'Please fill in keywords and response message' });
                      setTimeout(() => setTestResult(null), 3000);
                      return;
                    }
                    
                    const newResponse = {
                      id: Date.now(),
                      keywords: keywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k),
                      response: response.trim(),
                      category,
                      isActive: true,
                    };
                    
                    updateConfig({
                      customResponses: [...(config.customResponses || []), newResponse]
                    });
                    
                    // Clear form
                    document.getElementById('new-response-keywords').value = '';
                    document.getElementById('new-response-message').value = '';
                    
                    setTestResult({ type: 'success', message: 'Custom response added successfully!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Add Response
                </button>
              </div>
            </div>

            {/* Existing Responses */}
            <div className="custom-responses-list">
              <h3>📋 Active Custom Responses ({config.customResponses?.filter(r => r.isActive).length || 0} active)</h3>
              
              {(!config.customResponses || config.customResponses.length === 0) ? (
                <div className="no-responses">
                  <span className="no-responses-icon">💬</span>
                  <p>No custom responses configured. Add responses above to customize AI behavior.</p>
                </div>
              ) : (
                <div className="responses-grid">
                  {config.customResponses.map((resp) => (
                    <div key={resp.id} className={`response-card ${!resp.isActive ? 'inactive' : ''}`}>
                      <div className="response-card-header">
                        <span className={`response-category category-${resp.category}`}>
                          {resp.category === 'premium' ? '💎 Premium' :
                           resp.category === 'redirect' ? '🔗 Redirect' :
                           resp.category === 'info' ? 'ℹ️ Info' :
                           resp.category === 'warning' ? '⚠️ Warning' :
                           '✏️ Custom'}
                        </span>
                        <div className="response-actions">
                          <button
                            className={`btn-toggle ${resp.isActive ? 'active' : ''}`}
                            onClick={() => {
                              const updated = config.customResponses.map(r =>
                                r.id === resp.id ? { ...r, isActive: !r.isActive } : r
                              );
                              updateConfig({ customResponses: updated });
                            }}
                            title={resp.isActive ? 'Disable' : 'Enable'}
                          >
                            {resp.isActive ? '✓ Active' : '○ Inactive'}
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => {
                              if (window.confirm('Delete this custom response?')) {
                                updateConfig({
                                  customResponses: config.customResponses.filter(r => r.id !== resp.id)
                                });
                              }
                            }}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      <div className="response-keywords">
                        <span className="keywords-label">Keywords:</span>
                        <div className="keywords-tags">
                          {resp.keywords.map((kw, i) => (
                            <span key={i} className="keyword-tag">{kw}</span>
                          ))}
                        </div>
                      </div>
                      <div className="response-message">
                        <span className="message-label">Response:</span>
                        <p>{resp.response}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Templates */}
            <div className="response-templates">
              <h3>⚡ Quick Templates</h3>
              <p className="config-hint">Click a template to add it as a new custom response</p>
              <div className="templates-grid">
                <button
                  className="template-btn"
                  onClick={() => {
                    const newResponse = {
                      id: Date.now(),
                      keywords: ['insurance', 'verzekering', 'policy'],
                      response: '🔒 Insurance document management is a premium feature. Upgrade to securely store and organize all your insurance policies with automated renewal reminders.',
                      category: 'premium',
                      isActive: true,
                    };
                    updateConfig({ customResponses: [...(config.customResponses || []), newResponse] });
                    setTestResult({ type: 'success', message: 'Insurance template added!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }}
                >
                  🛡️ Insurance Premium
                </button>
                <button
                  className="template-btn"
                  onClick={() => {
                    const newResponse = {
                      id: Date.now(),
                      keywords: ['password', 'passwords', 'login', 'wachtwoord'],
                      response: '🔐 Secure password storage requires Premium. Upgrade to safely store and share login credentials with your trusted contacts.',
                      category: 'premium',
                      isActive: true,
                    };
                    updateConfig({ customResponses: [...(config.customResponses || []), newResponse] });
                    setTestResult({ type: 'success', message: 'Password template added!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }}
                >
                  🔑 Password Storage
                </button>
                <button
                  className="template-btn"
                  onClick={() => {
                    const newResponse = {
                      id: Date.now(),
                      keywords: ['lawyer', 'attorney', 'advocaat', 'legal help'],
                      response: '👔 Connect with verified legal professionals through our Professional Network. This premium feature gives you access to estate planning attorneys and notaries.',
                      category: 'redirect',
                      isActive: true,
                    };
                    updateConfig({ customResponses: [...(config.customResponses || []), newResponse] });
                    setTestResult({ type: 'success', message: 'Legal professional template added!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }}
                >
                  👔 Legal Professional
                </button>
                <button
                  className="template-btn"
                  onClick={() => {
                    const newResponse = {
                      id: Date.now(),
                      keywords: ['crypto', 'bitcoin', 'ethereum', 'cryptocurrency', 'nft'],
                      response: '💰 Digital asset management including cryptocurrencies and NFTs is available in our Premium tier. Securely document your digital assets with recovery instructions.',
                      category: 'premium',
                      isActive: true,
                    };
                    updateConfig({ customResponses: [...(config.customResponses || []), newResponse] });
                    setTestResult({ type: 'success', message: 'Crypto template added!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }}
                >
                  ₿ Crypto Assets
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Customization Tab */}
        {activeTab === 'dashboard' && (
          <div className="admin-section">
            <h2>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
              </svg>
              Dashboard Customization
            </h2>
            <p className="section-description">
              Control which sections and items appear on the user dashboard. Toggle visibility and customize icons for each element.
            </p>

            {/* Section Visibility */}
            <div className="dashboard-config-group">
              <h3>📍 Section Visibility</h3>
              <p className="config-hint">Toggle which main sections are visible on the dashboard</p>
              <div className="toggle-grid">
                {Object.entries(sectionItems).map(([key, item]) => (
                  <div key={key} className="toggle-item">
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={dashboardState.sections?.[key] !== false}
                        onChange={(e) => handleSectionToggle(key, e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                    <span className="toggle-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vault Categories */}
            <div className="dashboard-config-group">
              <h3>📁 Vault Categories</h3>
              <p className="config-hint">Configure which vault categories appear and their custom icons</p>
              <div className="item-config-grid">
                {Object.entries(categoryItems).map(([key, item]) => (
                  <div key={key} className="item-config-card">
                    <div className="item-header">
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={dashboardState.categories?.[key]?.visible !== false}
                          onChange={(e) => handleDashboardItemChange('categories', key, 'visible', e.target.checked)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="item-label">{item.label}</span>
                    </div>
                    <div className="item-icon-config">
                      <label>Icon:</label>
                      <div className="emoji-selector">
                        <span className="current-emoji">
                          {dashboardState.categories?.[key]?.customIcon || item.defaultIcon}
                        </span>
                        <select
                          value={dashboardState.categories?.[key]?.customIcon || item.defaultIcon}
                          onChange={(e) => handleDashboardItemChange('categories', key, 'customIcon', e.target.value)}
                        >
                          {emojiOptions.map((emoji) => (
                            <option key={emoji} value={emoji}>{emoji}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="item-image-config">
                      <label>Custom Image URL:</label>
                      <input
                        type="text"
                        placeholder="https://example.com/image.png"
                        value={dashboardState.categories?.[key]?.customImage || ''}
                        onChange={(e) => handleDashboardItemChange('categories', key, 'customImage', e.target.value)}
                      />
                      {dashboardState.categories?.[key]?.customImage && (
                        <div className="image-preview">
                          <img 
                            src={dashboardState.categories[key].customImage} 
                            alt="Preview" 
                            onError={(e) => e.target.style.display = 'none'}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-config-group">
              <h3>⚡ Quick Actions</h3>
              <p className="config-hint">Configure which quick actions appear and their custom icons</p>
              <div className="item-config-grid">
                {Object.entries(quickActionItems).map(([key, item]) => (
                  <div key={key} className="item-config-card">
                    <div className="item-header">
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={dashboardState.quickActions?.[key]?.visible !== false}
                          onChange={(e) => handleDashboardItemChange('quickActions', key, 'visible', e.target.checked)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="item-label">{item.label}</span>
                    </div>
                    <div className="item-icon-config">
                      <label>Icon:</label>
                      <div className="emoji-selector">
                        <span className="current-emoji">
                          {dashboardState.quickActions?.[key]?.customIcon || item.defaultIcon}
                        </span>
                        <select
                          value={dashboardState.quickActions?.[key]?.customIcon || item.defaultIcon}
                          onChange={(e) => handleDashboardItemChange('quickActions', key, 'customIcon', e.target.value)}
                        >
                          {emojiOptions.map((emoji) => (
                            <option key={emoji} value={emoji}>{emoji}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="item-image-config">
                      <label>Custom Image URL:</label>
                      <input
                        type="text"
                        placeholder="https://example.com/image.png"
                        value={dashboardState.quickActions?.[key]?.customImage || ''}
                        onChange={(e) => handleDashboardItemChange('quickActions', key, 'customImage', e.target.value)}
                      />
                      {dashboardState.quickActions?.[key]?.customImage && (
                        <div className="image-preview">
                          <img 
                            src={dashboardState.quickActions[key].customImage} 
                            alt="Preview" 
                            onError={(e) => e.target.style.display = 'none'}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Advanced Features */}
            <div className="dashboard-config-group">
              <h3>🚀 Advanced Features</h3>
              <p className="config-hint">Configure which advanced features appear in the Features Hub</p>
              <div className="item-config-grid large">
                {Object.entries(featureItems).map(([key, item]) => (
                  <div key={key} className="item-config-card">
                    <div className="item-header">
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={dashboardState.features?.[key]?.visible !== false}
                          onChange={(e) => handleDashboardItemChange('features', key, 'visible', e.target.checked)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="item-label">{item.label}</span>
                    </div>
                    <div className="item-icon-config">
                      <label>Icon:</label>
                      <div className="emoji-selector">
                        <span className="current-emoji">
                          {dashboardState.features?.[key]?.customIcon || item.defaultIcon}
                        </span>
                        <select
                          value={dashboardState.features?.[key]?.customIcon || item.defaultIcon}
                          onChange={(e) => handleDashboardItemChange('features', key, 'customIcon', e.target.value)}
                        >
                          {emojiOptions.map((emoji) => (
                            <option key={emoji} value={emoji}>{emoji}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="item-image-config">
                      <label>Custom Image URL:</label>
                      <input
                        type="text"
                        placeholder="https://example.com/image.png"
                        value={dashboardState.features?.[key]?.customImage || ''}
                        onChange={(e) => handleDashboardItemChange('features', key, 'customImage', e.target.value)}
                      />
                      {dashboardState.features?.[key]?.customImage && (
                        <div className="image-preview">
                          <img 
                            src={dashboardState.features[key].customImage} 
                            alt="Preview" 
                            onError={(e) => e.target.style.display = 'none'}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-actions">
              <button className="btn-secondary" onClick={handleReset}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
                Reset All to Defaults
              </button>
              <button className="btn-primary" onClick={handleSaveDashboard}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                  <polyline points="17,21 17,13 7,13 7,21"/>
                  <polyline points="7,3 7,8 15,8"/>
                </svg>
                Save Dashboard Settings
              </button>
            </div>
          </div>
        )}

        {/* Chat Logs Tab */}
        {activeTab === 'logs' && (
          <div className="admin-section" key={logsRefreshKey}>
            <div className="section-header-with-refresh">
              <div>
                <h2>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                  </svg>
                  Chat Logs & Token Usage
                </h2>
                <p className="section-description">
                  View conversation history and monitor AI token consumption.
                </p>
              </div>
              <button 
                className="btn-refresh" 
                onClick={() => setLogsRefreshKey(prev => prev + 1)}
                title="Refresh logs"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 4v6h-6"/>
                  <path d="M1 20v-6h6"/>
                  <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                </svg>
                Refresh
              </button>
            </div>

            {/* Token Usage Summary */}
            <div className="token-usage-summary">
              <h3>📊 Token Usage Statistics</h3>
              <div className="token-stats-grid">
                <div className="token-stat-card">
                  <span className="stat-value">{(config.tokenUsage?.totalTokens || 0).toLocaleString()}</span>
                  <span className="stat-label">Total Tokens</span>
                </div>
                <div className="token-stat-card">
                  <span className="stat-value">{(config.tokenUsage?.totalInputTokens || 0).toLocaleString()}</span>
                  <span className="stat-label">Input Tokens</span>
                </div>
                <div className="token-stat-card">
                  <span className="stat-value">{(config.tokenUsage?.totalOutputTokens || 0).toLocaleString()}</span>
                  <span className="stat-label">Output Tokens</span>
                </div>
                <div className="token-stat-card">
                  <span className="stat-value">{config.tokenUsage?.sessionCount || 0}</span>
                  <span className="stat-label">Total Conversations</span>
                </div>
              </div>
            </div>

            {/* Chat Logs List */}
            <div className="chat-logs-section">
              <div className="logs-header">
                <h3>💬 Conversation History</h3>
                <span className="log-count">{config.chatLogs?.length || 0} entries (max 100)</span>
              </div>

              {(!config.chatLogs || config.chatLogs.length === 0) ? (
                <div className="no-logs">
                  <span className="no-logs-icon">📭</span>
                  <p>No chat logs yet. Conversations will appear here after users interact with the AI assistant.</p>
                </div>
              ) : (
                <div className="logs-list">
                  {[...config.chatLogs].reverse().map((log) => (
                    <div key={log.id} className="log-entry">
                      <div className="log-header">
                        <span className={`log-origin origin-${log.origin || 'unknown'}`}>
                          {log.origin === 'ai-assistant' ? '💬 AI Assistant' : 
                           log.origin === 'ai-assistant-custom' ? '✨ Assistant Custom' :
                           log.origin === 'ai-guide' ? '🧠 AI Guide' :
                           log.origin === 'ai-guide-local' ? '📍 Guide (Local)' :
                           log.origin === 'ai-guide-quick' ? '⚡ Quick Action' :
                           log.origin === 'ai-guide-fallback' ? '🔄 Guide Fallback' :
                           log.origin === 'ai-guide-error' ? '⚠️ Guide Error' :
                           log.origin === 'ai-guide-custom' ? '✨ Guide Custom' :
                           log.origin === 'admin-test' ? '🔧 Admin Test' : 
                           log.origin === 'demo-mode' ? '🎭 Demo Mode' : 
                           '❓ Unknown'}
                        </span>
                        <span className="log-timestamp">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                        <span className="log-model">{log.provider} / {log.model}</span>
                        <span className="log-tokens">
                          🎟️ {log.totalTokens || 0} tokens
                          <span className="token-breakdown">
                            (↓{log.inputTokens || 0} ↑{log.outputTokens || 0})
                          </span>
                        </span>
                      </div>
                      <div className="log-content">
                        <div className="log-question">
                          <span className="log-label">Q:</span>
                          <span className="log-text">{log.question}</span>
                        </div>
                        <div className="log-answer">
                          <span className="log-label">A:</span>
                          <span className="log-text">{log.answer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="section-actions">
              <button 
                className="btn-refresh" 
                onClick={() => setLogsRefreshKey(prev => prev + 1)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 4v6h-6"/>
                  <path d="M1 20v-6h6"/>
                  <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
                </svg>
                Refresh Logs
              </button>
              <button 
                className="btn-danger" 
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear all chat logs? This cannot be undone.')) {
                    clearChatLogs();
                    setTestResult({ type: 'success', message: 'Chat logs cleared successfully!' });
                    setTimeout(() => setTestResult(null), 3000);
                  }
                }}
                disabled={!config.chatLogs || config.chatLogs.length === 0}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3,6 5,6 21,6"/>
                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                  <line x1="10" y1="11" x2="10" y2="17"/>
                  <line x1="14" y1="11" x2="14" y2="17"/>
                </svg>
                Clear All Logs
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
