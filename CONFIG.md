# 🔧 CONFIGURACIÓN DEL PROYECTO

Este documento explica cómo configurar y ejecutar el Mini Dashboard Financiero.

## 1️⃣ Requisitos del Sistema

### Mínimos
- Node.js 16.0 o superior
- npm 7.0 o superior
- 200 MB de espacio en disco
- Conexión a internet (para instalar dependencias y usar IA)

### Recomendados
- Node.js 18.0 o superior
- npm 9.0 o superior
- Editor de código (VS Code recomendado)
- 500 MB de espacio en disco

### Verificar Instalación
```bash
node --version    # Debería mostrar v16+
npm --version     # Debería mostrar 7.0+
```

---

## 2️⃣ Instalación

### Opción A: Instalación Automática (Windows)
```bash
.\setup.bat
```

### Opción B: Instalación Automática (macOS/Linux)
```bash
chmod +x setup.sh
./setup.sh
```

### Opción C: Instalación Manual
```bash
# Instalar dependencias
npm install

# Crear archivo .env
cp .env.example .env

# Iniciar servidor
npm run dev
```

---

## 3️⃣ Configuración de la Clave API

### Paso 1: Obtener Clave de Anthropic

1. Abre: **https://console.anthropic.com/**
2. Crea cuenta o inicia sesión
3. Ve a **"API Keys"** en el menú izquierdo
4. Haz clic en **"Create Key"**
5. Copia la clave (comienza con `sk-ant-...`)

### Paso 2: Guardar en el Proyecto

#### Método 1: Editar .env directamente
1. Abre el archivo `.env` en tu editor
2. Reemplaza `your_api_key_here` con tu clave
3. Ejemplo:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-v0-1234567890abcdefghij
   ```

#### Método 2: Configurar en tiempo de ejecución
El dashboard permite configurar la clave en la interfaz sin .env

---

## 4️⃣ Variables de Entorno

### .env
```bash
# Clave API de Anthropic
# Obtén la clave en: https://console.anthropic.com/
VITE_ANTHROPIC_API_KEY=tu_clave_aqui

# Nota: Vite convierte variables VITE_ en import.meta.env
```

### .env.local (Alternativa)
Puedes usar `.env.local` en lugar de `.env` para tests locales

---

## 5️⃣ Comandos Disponibles

### Desarrollo
```bash
npm run dev
# Inicia el servidor en http://localhost:3000
# Incluye hot module replacement (cambios en vivo)
```

### Build para Producción
```bash
npm run build
# Compila toda la aplicación para producción
# Los archivos se guardan en la carpeta "dist/"
```

### Preview de Build
```bash
npm run preview
# Previsualiza el build local antes de hacer deploy
```

### Linting (Verificar Código)
```bash
npm run lint
# Verifica el código usando ESLint
# (Opcional: necesita eslint instalado)
```

---

## 6️⃣ Estructura de Carpetas Explicada

```
financiamiento-IA/
│
├── src/                          # Código fuente
│   ├── App.jsx                   # Componente principal
│   ├── App.css                   # Estilos del App
│   ├── main.jsx                  # Punto de entrada React
│   │
│   ├── components/               # Componentes React
│   │   ├── DataInputForm.jsx     # Formulario de entrada
│   │   ├── DataInputForm.css
│   │   ├── KPICards.jsx          # Visualización de KPIs
│   │   ├── KPICards.css
│   │   ├── AIAnalysis.jsx        # Panel de análisis con IA
│   │   └── AIAnalysis.css
│   │
│   ├── utils/                    # Funciones utilitarias
│   │   ├── kpiCalculator.js      # Lógica de cálculo
│   │   └── aiAnalyzer.js         # Integración con Claude
│   │
│   └── hooks/                    # Custom hooks (vacío por ahora)
│
├── index.html                    # HTML principal
├── vite.config.js                # Configuración de Vite
├── package.json                  # Dependencias del proyecto
│
├── .env.example                  # Plantilla de .env
├── .env                          # Tu .env real (no compartir)
├── .gitignore                    # Archivos a ignorar en Git
│
├── README.md                     # Documentación completa
├── INSTALL.md                    # Instrucciones de instalación
├── FEATURES.md                   # Lista de características
├── PROJECT_SUMMARY.md            # Resumen del proyecto
└── CONFIG.md                     # Este archivo
```

---

## 7️⃣ Configuración de Ports y URLs

### Puerto por Defecto
```
http://localhost:3000
```

### Si el Puerto 3000 está en Uso
Vite usará automáticamente el siguiente puerto disponible:
```
http://localhost:3001
http://localhost:3002
(etc.)
```

### Cambiar Puerto Manualmente
En `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 5000,  // Cambiar aquí
    open: true
  }
})
```

---

## 8️⃣ Variables de Entorno en Vite

### Cómo Acceder
En tu código React/JavaScript:
```javascript
const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
```

### Importante
- Solo las variables que empiezan con `VITE_` son accesibles
- Las variables privadas (sin `VITE_`) no están disponibles en el cliente
- Esto es una característica de seguridad

---

## 9️⃣ Solución de Problemas Comunes

### Error: "npm not recognized"
```bash
# Instala Node.js desde: https://nodejs.org/
# Reinicia tu terminal después de instalar
```

### Error: "Module not found"
```bash
# Elimina node_modules y reinstala
rm -r node_modules
npm install
```

### Error: "Port 3000 is already in use"
```bash
# Vite usará automáticamente otro puerto
# O cierra lo que esté usando el 3000
```

### Error: "VITE_ANTHROPIC_API_KEY is not set"
```bash
# Asegúrate que .env existe y tiene la clave
# Reinicia el servidor con Ctrl+C y npm run dev
```

### Error de API de Anthropic
- Verifica que tu clave sea correcta
- Comprueba que tienes créditos disponibles
- Revisa tu conexión a internet

---

## 🔟 Deployment (Desplegar)

### En Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### En Netlify
```bash
# Build local
npm run build

# Los archivos en "dist/" son listos para desplegar
# Sube la carpeta "dist/" a Netlify
```

### En tu propio servidor
```bash
# 1. Build local
npm run build

# 2. Copia la carpeta "dist/" a tu servidor
# 3. Configura el servidor para servir index.html

# Nota: Para que routing funcione correctamente,
# todos los requests deben servir index.html
```

---

## 1️⃣1️⃣ Mejores Prácticas

### Security
✅ Nunca compartas tu archivo `.env`
✅ Nunca hagas commit del `.env` a Git
✅ Rotate tus claves API regularmente
✅ Usa diferentes claves para dev y producción

### Performance
✅ Usa `npm run build` para producción
✅ Revisa el tamaño con `npm run build`
✅ Mantén las dependencias actualizadas

### Development
✅ Usa `npm run dev` para desarrollo
✅ Aprovecha el hot reload (cambios en vivo)
✅ Usa las DevTools de React (Chrome Extension)

---

## 1️⃣2️⃣ Actualizar Dependencias

```bash
# Ver qué puede actualizarse
npm outdated

# Actualizar todo
npm update

# Instalar versión específica
npm install react@18.3.0
```

---

## 1️⃣3️⃣ Debugging

### En el Navegador
1. Abre Developer Tools: `F12` o `Ctrl+Shift+I`
2. Ve a la pestaña "Console"
3. Verás mensajes de error detallados

### React DevTools
1. Instala la extensión: https://react-devtools-tutorial.vercel.app/
2. Verás la estructura de componentes
3. Puedes inspeccionar props y state

### Logs en Consola
```javascript
console.log('Valor:', value);
console.error('Error:', error);
console.warn('Advertencia:', warning);
```

---

## 1️⃣4️⃣ Performance Optimization

```bash
# Analizar tamaño del bundle
npm run build
# Ver qué ocupa más espacio
```

---

## 1️⃣5️⃣ Recursos Útiles

- 📚 [Documentación React](https://react.dev/)
- 🚀 [Documentación Vite](https://vitejs.dev/)
- 🤖 [API Claude - Anthropic](https://docs.anthropic.com/)
- 🎨 [CSS Reference - MDN](https://developer.mozilla.org/es/docs/Web/CSS)
- 📖 [JavaScript Moderno](https://javascript.info/)

---

## Próximos Pasos

1. ✅ Instala con `npm install`
2. ✅ Copia `.env.example` a `.env`
3. ✅ Agrega tu clave API de Anthropic
4. ✅ Ejecuta `npm run dev`
5. ✅ ¡Disfruta el dashboard! 🎉

---

**¿Problemas?** Revisa la sección "Solución de Problemas" o consulta la documentación.
