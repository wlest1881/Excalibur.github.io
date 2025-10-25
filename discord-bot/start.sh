#!/bin/bash

echo "🚀 Roblox Discord Bot Başlatılıyor..."
echo ""

# Bota git
cd /app/discord-bot

# Bağımlılıklar yüklü mü kontrol et
if [ ! -d "node_modules" ]; then
    echo "📦 Bağımlılıklar yüklenilyor..."
    yarn install
    echo ""
fi

# Komutları kaydet
echo "📝 Discord komutları kaydediliyor..."
node deploy-commands.js
echo ""

# Botu başlat
echo "🤖 Bot başlatılıyor..."
echo ""
node index.js
