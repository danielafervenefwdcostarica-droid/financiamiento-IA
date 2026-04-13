/**
 * Módulo de cálculo de indicadores financieros (KPIs)
 * Calcula métricas clave para análisis de liquidez
 */

export const calculateKPIs = (financialData) => {
  const {
    activosCorrientes = 0,
    pasivosCorrientes = 0,
    inventarios = 0,
    ingresos = 0,
    gastos = 0,
    cuentasPorCobrar = 0,
  } = financialData;

  // Razón Corriente = Activos Corrientes / Pasivos Corrientes
  // Mide la capacidad de la empresa para pagar sus deudas a corto plazo
  const razonCorriente = pasivosCorrientes > 0 
    ? (activosCorrientes / pasivosCorrientes).toFixed(2)
    : 0;

  // Razón Rápida = (Activos Corrientes - Inventarios) / Pasivos Corrientes
  // Similar a razón corriente, pero más conservadora (excluye inventarios)
  const razonRapida = pasivosCorrientes > 0
    ? ((activosCorrientes - inventarios) / pasivosCorrientes).toFixed(2)
    : 0;

  // Margen de Ganancia = (Ingresos - Gastos) / Ingresos
  // Porcentaje de ganancia sobre los ingresos totales
  const margenGanancia = ingresos > 0
    ? (((ingresos - gastos) / ingresos) * 100).toFixed(2)
    : 0;

  // Capital de Trabajo = Activos Corrientes - Pasivos Corrientes
  // Recursos disponibles para operaciones después de pagar deudas corto plazo
  const capitalTrabajo = (activosCorrientes - pasivosCorrientes).toFixed(2);

  // Días de Cobranza = (Cuentas por Cobrar / Ingresos) * 365
  // Días promedio que tarda en cobrar las ventas a crédito
  const diasCobranza = ingresos > 0
    ? ((cuentasPorCobrar / ingresos) * 365).toFixed(2)
    : 0;

  return {
    razonCorriente: parseFloat(razonCorriente),
    razonRapida: parseFloat(razonRapida),
    margenGanancia: parseFloat(margenGanancia),
    capitalTrabajo: parseFloat(capitalTrabajo),
    diasCobranza: parseFloat(diasCobranza),
  };
};

/**
 * Interpreta los KPIs y proporciona insights básicos
 */
export const getKPIInsights = (kpis) => {
  const insights = [];

  // Análisis de Razón Corriente
  if (kpis.razonCorriente > 2) {
    insights.push({
      kpi: 'Razón Corriente',
      valor: kpis.razonCorriente,
      estado: 'Excelente',
      mensaje: 'La empresa tiene excelente capacidad para pagar deudas a corto plazo'
    });
  } else if (kpis.razonCorriente >= 1.5) {
    insights.push({
      kpi: 'Razón Corriente',
      valor: kpis.razonCorriente,
      estado: 'Bueno',
      mensaje: 'La empresa tiene buena capacidad para cubrir sus obligaciones'
    });
  } else if (kpis.razonCorriente >= 1) {
    insights.push({
      kpi: 'Razón Corriente',
      valor: kpis.razonCorriente,
      estado: 'Aceptable',
      mensaje: 'La empresa puede cubrir sus obligaciones, pero con poco margen'
    });
  } else {
    insights.push({
      kpi: 'Razón Corriente',
      valor: kpis.razonCorriente,
      estado: 'Crítico',
      mensaje: '⚠️ La empresa podría tener dificultades para pagar sus deudas a corto plazo'
    });
  }

  // Análisis de Margen de Ganancia
  if (kpis.margenGanancia > 20) {
    insights.push({
      kpi: 'Margen de Ganancia',
      valor: `${kpis.margenGanancia}%`,
      estado: 'Excelente',
      mensaje: 'Excelente rentabilidad operativa'
    });
  } else if (kpis.margenGanancia > 10) {
    insights.push({
      kpi: 'Margen de Ganancia',
      valor: `${kpis.margenGanancia}%`,
      estado: 'Bueno',
      mensaje: 'Rentabilidad operativa saludable'
    });
  } else if (kpis.margenGanancia >= 0) {
    insights.push({
      kpi: 'Margen de Ganancia',
      valor: `${kpis.margenGanancia}%`,
      estado: 'Moderado',
      mensaje: 'La empresa es rentable, pero con márgenes ajustados'
    });
  } else {
    insights.push({
      kpi: 'Margen de Ganancia',
      valor: `${kpis.margenGanancia}%`,
      estado: 'Crítico',
      mensaje: '⚠️ La empresa está operando con pérdidas'
    });
  }

  return insights;
};
