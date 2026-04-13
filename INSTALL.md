# 🚀 Instrucciones de Instalación Detalladas

## Opción 1: Instalación Automática (Recomendado)

### En Windows:
1. Abre PowerShell en la carpeta del proyecto
2. Ejecuta: `.\setup.bat`
3. Sigue las instrucciones en pantalla

### En macOS/Linux:
1. Abre Terminal en la carpeta del proyecto
2. Ejecuta: `chmod +x setup.sh && ./setup.sh`
3. Sigue las instrucciones en pantalla

---

## Opción 2: Instalación Manual

### Paso 1: Instalar Dependencias
```bash
npm install
```

**Esto instala:**
- React 18.2.0
- Vite 5.0.0
- @anthropic-ai/sdk 0.14.0
- Todas las herramientas de desarrollo

Tiempo estimado: 2-5 minutos (depende de tu conexión)

### Paso 2: Configurar la Clave API

#### a) Obtener la Clave API:
1. Visita: https://console.anthropic.com/
2. Inicia sesión o crea una cuenta
3. Ve a API Keys
4. Haz clic en "Create Key"
5. Copia la clave generada

#### b) Guardar la Clave:
1. Copia el archivo `.env.example` a `.env`
   ```bash
   cp .env.example .env
   ```

2. Abre `.env` en un editor de texto

3. Reemplaza `your_api_key_here` con tu clave:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-v0-1234567890abcdef...
   ```

4. Guarda el archivo (¡NO compartas este archivo!)

### Paso 3: Iniciar el Servidor

```bash
npm run dev
```

**Resultado esperado:**
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

El navegador se abrirá automáticamente en `http://localhost:3000`

---

## Prueba Rápida

1. **Ingresa datos de ejemplo:**
   - Ingresos: 500,000
   - Gastos: 350,000
   - Activos Corrientes: 100,000
   - Pasivos Corrientes: 50,000
   - Inventarios: 20,000
   - Cuentas por Cobrar: 80,000

2. **Haz clic en:** "🚀 Analizar Datos"

3. **Deberías ver:**
   - 5 tarjetas con KPIs calculados
   - Sección de "Puntos Clave"

4. **Para análisis con IA:**
   - Haz clic en "⚙️ Configurar Clave API"
   - Ingresa tu clave
   - Hace clic en "🚀 Realizar Análisis"

---

## Solución de Problemas

### Error: "Module not found"
```bash
# Elimina node_modules y reinstala
rm -r node_modules
npm install
```

### Error: "VITE_ANTHROPIC_API_KEY is not set"
- Verifica que el archivo `.env` existe
- Revisa que tiene la clave correcta
- Reinicia el servidor: `npm run dev`

### Puerto 3000 ya está en uso
Vite usará el siguiente puerto disponible automáticamente

### Error de API de Anthropic
- Verifica que tu clave sea válida
- Revisa que tengas créditos disponibles
- Comprueba tu conexión a internet

---

## Build para Producción

Cuando estés listo para desplegar:

```bash
npm run build
```

Esto genera:
- Carpeta `dist/` con los archivos optimizados
- Puedes desplegar `dist/` en cualquier hosting estático

### Desplegar en Vercel (recomendado):
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones

---

## Estructura de Archivos Después de Instalar

```
financiamiento-IA/
├── node_modules/          ← Instalado automáticamente
├── dist/                  ← Generado con "npm run build"
├── .env                   ← Tu configuración (NO compartir)
├── .env.example           ← Plantilla de .env
├── package.json           ← Dependencias del proyecto
├── vite.config.js         ← Configuración de Vite
├── index.html             ← Archivo HTML principal
├── README.md              ← Documentación completa
├── INSTALL.md             ← Este archivo
└── src/                   ← Código fuente
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── components/        ← Componentes React
    ├── utils/             ← Funciones utilitarias
    └── hooks/             ← Custom hooks (vacío por ahora)
```

---

## Verificación de Instalación

Para verificar que todo está correctamente instalado:

```bash
# Verifica Node.js
node --version

# Verifica npm
npm --version

# Verifica que el proyecto está definido
cat package.json
```

Deberías ver versiones recientes de Node y npm.

---

## Próximos Pasos

Una vez que todo esté corriendo:

1. **Prueba con datos reales:**
   - Reemplaza los valores de ejemplo con datos de una empresa

2. **Experimenta con la IA:**
   - Prueba diferentes combinaciones de datos
   - Observa cómo cambia el análisis

3. **Personaliza:**
   - Modifica los estilos CSS
   - Ajusta los rangos de KPIs en `kpiCalculator.js`
   - Cambia el prompt de IA en `aiAnalyzer.js`

4. **Expande:**
   - Añade más KPIs financieros
   - Integra gráficos (Chart.js, Recharts)
   - Implementa guardado de datos (IndexedDB)

---

## Documentación Adicional

- 📖 [README.md](README.md) - Documentación completa
- 💻 [Vite Docs](https://vitejs.dev/) - Documentación de Vite
- ⚛️ [React Docs](https://react.dev/) - Documentación de React
- 🤖 [Anthropic Docs](https://docs.anthropic.com/) - API de Claude

---

**¡Listo para comenzar!** 🎉

Si tienes problemas, revisa la sección "Solución de Problemas" o consulta la documentación.
