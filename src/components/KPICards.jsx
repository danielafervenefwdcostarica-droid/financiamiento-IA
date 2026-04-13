import React from 'react';
import './KPICards.css';

const KPICards = ({ kpis, insights }) => {
  const kpiList = [
    {
      title: 'Razón Corriente',
      value: kpis.razonCorriente,
      unit: '',
      description: 'Capacidad para pagar deudas a corto plazo',
      ideal: '1.5 - 2.0',
      icon: '💯',
      color: '#667eea'
    },
    {
      title: 'Razón Rápida',
      value: kpis.razonRapida,
      unit: '',
      description: 'Liquidez sin contar inventarios',
      ideal: '1.0 - 1.2',
      icon: '⚡',
      color: '#f093fb'
    },
    {
      title: 'Margen de Ganancia',
      value: kpis.margenGanancia,
      unit: '%',
      description: 'Rentabilidad sobre ingresos',
      ideal: '> 15%',
      icon: '📊',
      color: '#4facfe'
    },
    {
      title: 'Capital de Trabajo',
      value: `$${kpis.capitalTrabajo.toLocaleString()}`,
      unit: '',
      description: 'Recursos disponibles para operaciones',
      ideal: 'Positivo',
      icon: '💼',
      color: '#43e97b'
    },
    {
      title: 'Días de Cobranza',
      value: Math.round(kpis.diasCobranza),
      unit: 'días',
      description: 'Promedio para cobrar ventas',
      ideal: '< 30 días',
      icon: '📅',
      color: '#fa709a'
    }
  ];

  return (
    <div className="kpi-container">
      <h2>Indicadores Clave (KPIs)</h2>
      
      <div className="kpi-grid">
        {kpiList.map((kpi, index) => (
          <div key={index} className="kpi-card" style={{ borderTopColor: kpi.color }}>
            <div className="kpi-header">
              <span className="kpi-icon">{kpi.icon}</span>
              <h3>{kpi.title}</h3>
            </div>
            
            <div className="kpi-value">
              {kpi.value}{kpi.unit}
            </div>
            
            <p className="kpi-description">{kpi.description}</p>
            
            <div className="kpi-ideal">
              <small>Ideal: <strong>{kpi.ideal}</strong></small>
            </div>
          </div>
        ))}
      </div>

      {insights.length > 0 && (
        <div className="insights-section">
          <h3>📍 Puntos Clave</h3>
          <div className="insights-list">
            {insights.map((insight, index) => (
              <div key={index} className={`insight-item insight-${insight.estado.toLowerCase()}`}>
                <div className="insight-header">
                  <strong>{insight.kpi}</strong>
                  <span className="insight-status">{insight.estado}</span>
                </div>
                <p>{insight.mensaje}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default KPICards;
