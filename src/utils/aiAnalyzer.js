/**
 * Servicio de integración con Claude API
 * Realiza análisis financiero automático usando IA
 */

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const API_BASE = 'https://api.anthropic.com/v1';

export const analyzeFinancialDataWithAI = async (financialData, kpis) => {
  if (!API_KEY) {
    throw new Error('La clave API de Anthropic no está configurada. Verifica el archivo .env');
  }

  const prompt = `Analiza los siguientes datos financieros de una empresa y proporciona un análisis gerencial breve y actionable:

DATOS FINANCIEROS:
- Ingresos: $${financialData.ingresos?.toLocaleString() || 0}
- Gastos: $${financialData.gastos?.toLocaleString() || 0}
- Ganancias: $${(financialData.ingresos - financialData.gastos)?.toLocaleString() || 0}
- Activos Corrientes: $${financialData.activosCorrientes?.toLocaleString() || 0}
- Pasivos Corrientes: $${financialData.pasivosCorrientes?.toLocaleString() || 0}
- Inventarios: $${financialData.inventarios?.toLocaleString() || 0}
- Cuentas por Cobrar: $${financialData.cuentasPorCobrar?.toLocaleString() || 0}

INDICADORES CLAVE (KPIs):
- Razón Corriente: ${kpis.razonCorriente} (Ideal: 1.5 - 2)
- Razón Rápida: ${kpis.razonRapida} (Ideal: 1.0 - 1.2)
- Margen de Ganancia: ${kpis.margenGanancia}% (Ideal: > 15%)
- Capital de Trabajo: $${kpis.capitalTrabajo}
- Días de Cobranza: ${kpis.diasCobranza} días

Por favor proporciona:
1. Un resumen ejecutivo (2-3 oraciones)
2. 3-4 puntos clave de atención
3. 2-3 recomendaciones específicas de acción

Responde en español y de manera concisa.`;

  try {
    const response = await fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Error de Anthropic: ${error.error?.message || 'Error desconocido'}`);
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('Error al analizar datos con IA:', error);
    throw error;
  }
};
