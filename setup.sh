#!/bin/bash

# 🚀 GUÍA DE INICIO RÁPIDO - Mini Dashboard Financiero

echo "=============================================
  💼 Mini Dashboard Financiero con IA
  Guía de Inicio Rápido
=============================================="

# Paso 1: Instalar dependencias
echo ""
echo "📦 Paso 1: Instalando dependencias..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Error al instalar dependencias"
    exit 1
fi

echo "✅ Dependencias instaladas correctamente"

# Paso 2: Crear archivo .env
echo ""
echo "⚙️  Paso 2: Configurando variables de entorno..."

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Archivo .env creado"
    echo "   📝 Recuerda: Edita .env y añade tu clave API de Anthropic"
else
    echo "ℹ️  Archivo .env ya existe"
fi

# Paso 3: Iniciar servidor de desarrollo
echo ""
echo "🚀 Paso 3: Iniciando servidor de desarrollo..."
echo "   👉 El dashboard se abrirá en http://localhost:3000"
echo ""

npm run dev

echo ""
echo "=============================================
¡Listo para usar el dashboard! 🎉
=============================================="
