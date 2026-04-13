# 💼 Mini Dashboard Financiero con IA

Un dashboard web moderno para análisis financiero automático utilizando Inteligencia Artificial.

## 🎯 Características Principales

- 📊 **Visualización de Datos Financieros**: Ingresa ingresos, gastos y activos fácilmente
- 🔢 **Cálculo Automático de KPIs**: 
  - Razón Corriente (liquidez a corto plazo)
  - Razón Rápida (liquidez más conservadora)
  - Margen de Ganancia (rentabilidad)
  - Capital de Trabajo
  - Días de Cobranza

- 🤖 **Análisis Inteligente con Claude**: Obtén análisis gerencial automático basado en IA
- 🎨 **Interfaz Moderna y Responsiva**: Diseño limpio y adaptable a cualquier dispositivo
- ⚡ **Rendimiento Optimizado**: Desarrollado con React y Vite

## 🛠️ Stack Tecnológico

- **Frontend**: React 18.2 + Vite
- **IA**: Claude API (Anthropic)
- **Estilos**: CSS3 con Gradientes y Animaciones
- **Build**: Vite

## 📋 Requisitos

- Node.js (versión 16 o superior)
- npm o yarn
- Clave API de Anthropic (para análisis con IA)

## 🚀 Instalación y Configuración

### 1. Clonar o descargar el proyecto

```bash
cd financiamiento-IA
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la Clave API

Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```bash
VITE_ANTHROPIC_API_KEY=tu_clave_api_aqui
```

**Obtén tu clave API aquí**: [Anthropic Console](https://console.anthropic.com/)

### 4. Ejecutar el proyecto en desarrollo

```bash
npm run dev
```

El dashboard se abrirá en `http://localhost:3000`

### 5. Construir para producción

```bash
npm run build
```

Los archivos se generarán en la carpeta `dist/`

## 📚 Guía de Uso

### Ingresa Datos Financieros

1. En el formulario superior, ingresa los siguientes datos:
   - **Ingresos Totales**: Dinero total que entra al negocio
   - **Gastos Operacionales**: Dinero que sale para operar
   - **Activos Corrientes**: Recursos disponibles en corto plazo
   - **Pasivos Corrientes**: Deudas a pagar en corto plazo
   - **Inventarios**: Valor del stock
   - **Cuentas por Cobrar**: Dinero pendiente de clientes

2. Haz clic en **"🚀 Analizar Datos"**

### Interpreta los KPIs

El dashboard calcula automáticamente:

- **Razón Corriente**: Si es > 1, significa que tienes más activos que pasivos
- **Razón Rápida**: Más conservadora, útil si tienes mucho inventario
- **Margen de Ganancia**: Porcentaje de cada venta que es ganancia pura
- **Capital de Trabajo**: Dinero disponible para operaciones después de pagar deudas

### Análisis con IA

1. Haz clic en **"⚙️ Configurar Clave API"**
2. Ingresa tu clave de Anthropic
3. El sistema analizará tus datos y te dará:
   - Resumen ejecutivo
   - Puntos críticos a atender
   - Recomendaciones específicas

## 📊 Ejemplo de Datos

Para probar el dashboard, usa estos datos de ejemplo:

```
Ingresos Totales: $500,000
Gastos Operacionales: $350,000
Activos Corrientes: $100,000
Pasivos Corrientes: $50,000
Inventarios: $20,000
Cuentas por Cobrar: $80,000
```

## 🏗️ Estructura del Proyecto

```
financiamiento-IA/
├── src/
│   ├── components/
│   │   ├── DataInputForm.jsx      # Formulario de entrada
│   │   ├── DataInputForm.css
│   │   ├── KPICards.jsx           # Tarjetas de indicadores
│   │   ├── KPICards.css
│   │   ├── AIAnalysis.jsx         # Componente de análisis IA
│   │   └── AIAnalysis.css
│   ├── utils/
│   │   ├── kpiCalculator.js       # Lógica de cálculo de KPIs
│   │   └── aiAnalyzer.js          # Integración con Claude API
│   ├── App.jsx                     # Componente principal
│   ├── App.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 🔑 Conceptos Financieros Explicados

### Razón Corriente
Mide cuántas veces puedes pagar tus deudas a corto plazo con tus activos:
```
Razón Corriente = Activos Corrientes ÷ Pasivos Corrientes
```
**Valor Ideal**: Entre 1.5 y 2.0

### Margen de Ganancia
Porcentaje de cada peso que realmente es ganancia:
```
Margen (%) = ((Ingresos - Gastos) ÷ Ingresos) × 100
```
**Valor Ideal**: > 15%

### Razón Rápida
Similar a la razón corriente, pero más conservadora:
```
Razón Rápida = (Activos Corrientes - Inventarios) ÷ Pasivos Corrientes
```
**Valor Ideal**: Entre 1.0 y 1.2

## 🤖 Cómo Funciona la IA

El dashboard usa el modelo **Claude 3.5 Sonnet** de Anthropic para:

1. **Analizar** tus KPIs en contexto
2. **Identificar** patrones y problemas potenciales
3. **Generar** recomendaciones personalizadas
4. **Explicar** en lenguaje ejecutivo

El análisis es confidencial y no se almacena en servidores.

## 🛡️ Seguridad

- Tu clave API se almacena solo en tu navegador (localStorage)
- Los datos financieros nunca se guardan en servidores
- Todas las llamadas a la API de Anthropic son directas desde tu navegador

## 📝 Notas de Desarrollo

- El proyecto usa **Vibe Coding** con asistencia de IA
- Los cálculos de KPIs siguen estándares contables internacionales
- El análisis con IA es complementario, no reemplaza auditorías profesionales

## 🎓 Propósito Educativo

Este proyecto es parte del programa de educación en desarrollo web y finanzas, combinando:
- Desarrollo frontend moderno con React
- Consumo de APIs externas (Anthropic)
- Lógica financiera y cálculo de indicadores
- Diseño responsivo y UX

## 📞 Soporte

Si encuentras problemas:

1. Verifica que tu clave API de Anthropic sea válida
2. Revisa la consola del navegador (F12) para mensajes de error
3. Asegúrate de tener Node.js 16+ instalado
4. Limpia el caché: `npm cache clean --force`
5. Reinstala dependencias: `npm install`

## 📄 Licencia

Este proyecto es de uso educativo y libre para modificar.

---

**Desarrollado con ❤️ usando JavaScript, React y Anthropic Claude**

Última actualización: 13 de Abril de 2026
