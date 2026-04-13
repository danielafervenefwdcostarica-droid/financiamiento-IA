import React, { useState } from 'react';
import './AIAnalysis.css';

const AIAnalysis = ({ onAnalyze, isLoading = false, error = null, analysis = null }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);

  const handleAnalyze = async () => {
    if (!apiKey) {
      alert('Por favor ingresa tu clave API de Anthropic');
      return;
    }
    // Guardar en localStorage para sesiones posteriores
    localStorage.setItem('anthropic_api_key', apiKey);
    await onAnalyze(apiKey);
    setShowKeyInput(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <div className="ai-analysis-container">
      <div className="ai-header">
        <h2>🤖 Análisis Inteligente con IA</h2>
        <p>Obtén insights automáticos basados en tus datos financieros</p>
      </div>

      {!showKeyInput && !analysis && (
        <div className="api-key-prompt">
          <p>Necesitas tu clave API de Anthropic para usar el análisis con IA</p>
          <button 
            onClick={() => setShowKeyInput(true)}
            className="setup-btn"
          >
            ⚙️ Configurar Clave API
          </button>
          <p className="help-text">
            <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer">
              Obtén tu clave API aquí →
            </a>
          </p>
        </div>
      )}

      {showKeyInput && (
        <div className="key-input-form">
          <label>Clave API de Anthropic:</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="sk-ant-..."
            disabled={isLoading}
          />
          <button 
            onClick={handleAnalyze}
            disabled={isLoading || !apiKey}
            className="analyze-btn"
          >
            {isLoading ? '⏳ Analizando...' : '🚀 Realizar Análisis'}
          </button>
        </div>
      )}

      {isLoading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Claude está analizando tus datos financieros...</p>
        </div>
      )}

      {error && (
        <div className="error-state">
          <h3>❌ Error</h3>
          <p>{error}</p>
          <button onClick={() => setShowKeyInput(true)}>
            Reintentar
          </button>
        </div>
      )}

      {analysis && (
        <div className="analysis-result">
          <button 
            className="new-analysis-btn"
            onClick={() => {
              setShowKeyInput(true);
              onAnalyze(apiKey);
            }}
          >
            ↻ Nuevo Análisis
          </button>
          <div className="analysis-content">
            {analysis.split('\n').map((line, index) => {
              if (line.trim() === '') return null;
              if (line.startsWith('##')) {
                return <h3 key={index} className="analysis-h3">{line.replace(/^##\s*/, '')}</h3>;
              }
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={index} className="analysis-bold">{line.replace(/\*\*/g, '')}</p>;
              }
              return <p key={index} className="analysis-text">{line}</p>;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalysis;
