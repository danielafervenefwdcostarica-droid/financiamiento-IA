@echo off
REM 🚀 GUÍA DE INICIO RÁPIDO - Mini Dashboard Financiero

echo =============================================
echo.
echo   💼 Mini Dashboard Financiero con IA
echo   Guía de Inicio Rápido
echo.
echo =============================================

REM Paso 1: Instalar dependencias
echo.
echo 📦 Paso 1: Instalando dependencias...
call npm install

if errorlevel 1 (
    echo ❌ Error al instalar dependencias
    pause
    exit /b 1
)

echo ✅ Dependencias instaladas correctamente

REM Paso 2: Crear archivo .env
echo.
echo ⚙️  Paso 2: Configurando variables de entorno...

if not exist ".env" (
    copy .env.example .env >nul
    echo ✅ Archivo .env creado
    echo    📝 Recuerda: Edita .env y añade tu clave API de Anthropic
) else (
    echo ℹ️  Archivo .env ya existe
)

REM Paso 3: Iniciar servidor de desarrollo
echo.
echo 🚀 Paso 3: Iniciando servidor de desarrollo...
echo    👉 El dashboard se abrirá en http://localhost:3000
echo.

call npm run dev

echo.
echo =============================================
echo ¡Listo para usar el dashboard! 🎉
echo =============================================
pause
