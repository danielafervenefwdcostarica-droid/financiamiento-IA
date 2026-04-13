import React, { useState, useEffect } from 'react';
import DataInputForm from './components/DataInputForm';
import KPICards from './components/KPICards';
import AIAnalysis from './components/AIAnalysis';
import { calculateKPIs, getKPIInsights } from './utils/kpiCalculator';
import { analyzeFinancialDataWithAI } from './utils/aiAnalyzer';
import './App.css';

function App() {
  const [financialData, setFinancialData] = useState(null);
  const [kpis, setKpis] = useState(null);
  const [insights, setInsights] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiError, setAiError] = useState(null);

  const handleDataSubmit = (data) => {
    setFinancialData(data);
    
    // Calcular KPIs automáticamente
    const calculatedKPIs = calculateKPIs(data);
    setKpis(calculatedKPIs);
    
    // Obtener insights
    const kpiInsights = getKPIInsights(calculatedKPIs);
    setInsights(kpiInsights);
    
    // Limpiar análisis anterior
    setAiAnalysis(null);
    setAiError(null);
  };

  const handleAIAnalysis = async (apiKey) => {
    if (!financialData || !kpis) {
      setAiError('Por favor, ingresa los datos financieros primero');
      return;
    }

    setIsLoadingAI(true);
    setAiError(null);
    
    try {
      // Configurar la variable de entorno temporalmente
      const originalEnv = import.meta.env.VITE_ANTHROPIC_API_KEY;
      import.meta.env.VITE_ANTHROPIC_API_KEY = apiKey;

      const analysis = await analyzeFinancialDataWithAI(financialData, kpis);
      setAiAnalysis(analysis);
      
      // Restaurar el estado anterior
      import.meta.env.VITE_ANTHROPIC_API_KEY = originalEnv;
    } catch (error) {
      setAiError(error.message);
      console.error('Error en análisis con IA:', error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>💼 Mini Dashboard Financiero</h1>
          <p className="subtitle">Análisis Financiero Inteligente con IA</p>
        </div>
      </header>

      <main className="app-main">
        <DataInputForm onSubmit={handleDataSubmit} />

        {kpis && financialData && (
          <>
            <KPICards kpis={kpis} insights={insights} />
            
            <AIAnalysis 
              onAnalyze={handleAIAnalysis}
              isLoading={isLoadingAI}
              error={aiError}
              analysis={aiAnalysis}
            />
          </>
        )}

        {!kpis && (
          <div className="welcome-message">
            <div className="welcome-content">
              <h2>👋 ¡Bienvenido al Dashboard Financiero!</h2>
              <p>Ingresa tus datos financieros arriba para comenzar.</p>
              <div className="features-list">
                <div className="feature">
                  <span className="feature-icon">📊</span>
                  <span>Calcula KPIs automáticamente</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🤖</span>
                  <span>Análisis inteligente con Claude IA</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">⚡</span>
                  <span>Visualización clara y datos en tiempo real</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Mini Dashboard Financiero © 2026 - Desarrollado con React, Vite y Anthropic Claude</p>
      </footer>
    </div>
  );
}

export default App;
