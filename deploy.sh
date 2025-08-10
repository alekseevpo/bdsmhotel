#!/bin/bash

# Скрипт для деплоя на обычный хостинг
echo "🚀 Начинаем деплой BDSM Hotel..."

# Проверяем зависимости
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен. Установите Node.js 18+"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен"
    exit 1
fi

# Устанавливаем зависимости
echo "📦 Устанавливаем зависимости..."
npm ci

# Собираем проект
echo "🔨 Собираем проект..."
npm run build

# Проверяем результат сборки
if [ ! -d "dist" ]; then
    echo "❌ Ошибка сборки. Папка dist не создана"
    exit 1
fi

echo "✅ Сборка завершена успешно!"
echo "📁 Файлы готовы в папке dist/"
echo ""
echo "📋 Следующие шаги:"
echo "1. Загрузите содержимое папки dist/ на ваш хостинг"
echo "2. Убедитесь, что на хостинге включена поддержка SPA (Single Page Application)"
echo "3. Настройте .htaccess для Apache или nginx.conf для Nginx"
echo ""
echo "🌐 Для загрузки используйте FTP/SFTP или панель управления хостингом" 