# 🤖 Roblox Discord Yönetim Botu

Roblox grup yönetimi için kapsamlı Discord botu. Rütbe yönetimi, oyun yasağı, aktiflik sorgulama ve daha fazlası!

## ✨ Özellikler

### 📊 Rütbe Yönetimi
- `/rütbe-sorgu` - Kullanıcının rütbe bilgilerini görüntüle
- `/rütbe-değiştir` - Kullanıcının rütbesini değiştir
- `/rütbe-terfi` - Kullanıcıyı terfi ettir
- `/rütbe-tenzil` - Kullanıcıyı tenzil et
- `/gruptan-at` - Kullanıcıyı gruptan at
- `/grup-listele` - Tüm grup rütbelerini listele

### 🏛️ Branş Sistemi
- `/branş-listele` - Branşları listele
- `/branş-istek` - Branş isteği kabul et
- `/branş-istek-sorgu` - Bekleyen istekleri görüntüle
- `/branş-rütbe-değiştir` - Branş rütbesini değiştir
- `/branş-rütbe-sorgu` - Branş rütbesini sorgula
- `/branş-rütbe-terfi` - Branş içi terfi
- `/branş-rütbe-tenzil` - Branş içi tenzil
- `/branşlardan-at` - Kullanıcıyı branştan at

### 🎮 Oyun Yönetimi
- `/aktiflik-sorgu` - Oyun aktifliğini görüntüle
- `/gamepass-sorgu` - Gamepass sahipliğini kontrol et
- `/oyun-yasakla` - Kullanıcıyı oyunda yasakla
- `/oyun-yasak-sorgu` - Yasak durumunu sorgula
- `/oyun-yasak-kaldır` - Yasağı kaldır
- `/oyun-yasak-listele` - Aktif yasakları listele

### 🔧 Yardımcı Komutlar
- `/ping` - Bot ping değerini görüntüle
- `/yenile` - RoWifi verilerini yenile
- `/süre-sınır-bilgi` - Rate limit bilgilerini görüntüle

## 🚀 Kurulum

### Gereksinimler
- Node.js v16.9.0 veya üstü
- Discord Bot Token
- Roblox Grup Yönetici Erişimi
- RoWifi Token (opsiyonel)

### Adım 1: Bağımlılıkları Yükle
```bash
cd /app/discord-bot
yarn install
# veya
npm install
```

### Adım 2: Konfigürasyon
`config.js` dosyasını düzenleyin:

```javascript
module.exports = {
  TOKEN: "discord_bot_token",
  CLIENT_ID: "bot_client_id",
  GUILD_ID: "sunucu_id",
  ROBLOX_COOKIE: "roblox_cookie",
  ROBLOX_GROUP_ID: "grup_id",
  ROWIFI_TOKEN: "rowifi_token",
  UNIVERSE_ID: "universe_id",
  logChannelId: "log_kanal_id",
  // ...
};
```

### Adım 3: Komutları Kaydet
```bash
node deploy-commands.js
```

### Adım 4: Botu Başlat
```bash
node index.js
# veya
npm start
```

## 🔑 Discord Bot Oluşturma

1. [Discord Developer Portal](https://discord.com/developers/applications)'a gidin
2. "New Application" butonuna tıklayın
3. Bot adını girin
4. Sol menüden "Bot" sekmesine gidin
5. "Add Bot" butonuna tıklayın
6. "Reset Token" butonuna tıklayıp token'i kopyalayın
7. "Privileged Gateway Intents" bölümünden şunları aktif edin:
   - ☑️ SERVER MEMBERS INTENT
   - ☑️ MESSAGE CONTENT INTENT

8. Sol menüden "OAuth2" > "URL Generator" sekmesine gidin
9. "SCOPES" bölümünden:
   - ☑️ bot
   - ☑️ applications.commands
10. "BOT PERMISSIONS" bölümünden:
    - ☑️ Administrator (veya gerekli yetkileri seçin)
11. Oluşan URL'yi kopyalayıp tarayıcıda açın
12. Botunuzu sunucunuza ekleyin

## 🍪 Roblox Cookie Alma

1. Roblox.com'a giriş yapın
2. Tarayıcı geliştirici araçlarını açın (F12)
3. "Application" veya "Storage" sekmesine gidin
4. "Cookies" > "https://www.roblox.com" seçin
5. ".ROBLOSECURITY" cookie'sini bulun
6. Değerini kopyalayın (tüm değer, `_|WARNING:...` ile başlar)

⚠️ **ÖNEMLİ:** Cookie'nizi asla kimseyle paylaşmayın! Hesabınızın çalınmasına neden olabilir.

## 🔒 Güvenlik

- `.env` dosyasını `.gitignore`'a ekleyin
- `config.js` dosyasını asla public repository'de paylaşmayın
- Roblox cookie'nizi düzenli olarak değiştirin
- Bot token'ini kimseyle paylaşmayın

## 📦 Proje Yapısı

```
discord-bot/
├── commands/          # Tüm bot komutları
│   ├── ping.js
│   ├── rütbe-sorgu.js
│   └── ...
├── events/            # Bot event'leri
│   ├── ready.js
│   └── interactionCreate.js
├── utils/             # Yardımcı fonksiyonlar
│   ├── roblox.js       # Roblox API fonksiyonları
│   ├── rowifi.js       # RoWifi entegrasyonu
│   ├── permissions.js  # Yetki kontrolü
│   └── logger.js       # Log sistemi
├── config.js          # Bot konfigürasyonu
├── index.js           # Ana bot dosyası
├── deploy-commands.js # Komut kaydı
└── package.json       # Bağımlılıklar
```

## 🐛 Bilinen Sorunlar ve Çözümler

### Bot komutları görünmüyor
- `deploy-commands.js` dosyasını çalıştırdınız mı?
- Bot sunucunuzda var mı?
- Bot'un `applications.commands` izni var mı?

### Roblox işlemler hata veriyor
- Cookie'niz geçerli mi?
- Grup yöneticisi yetkisi var mı?
- Rate limit'e takılmış olabilir misiniz?

### RoWifi çalışmıyor
- RoWifi token geçerli mi?
- RoWifi sunucunuzda kurulu mu?
- Kullanıcılar hesaplarını bağladı mı?

## 📝 Notlar

- **Branş Sistemi**: Branş komutları placeholder'dir. Kendi branş sisteminizi entegre etmeniz gerekir.
- **Oyun Yasakları**: Oyun yasak sistemi için Roblox DataStore API'si gerekir.
- **Rate Limits**: Roblox API'sinin dakika başına istek limitleri vardır.

## 👥 Katkıda Bulunma

Katkıda bulunmak için pull request açabilirsiniz!

## 📝 Lisans

ISC License

## ❤️ Desteğe İhtiyacınız mı Var?

Sorun yaşıyorsanız veya soru sormak istiyorsanız, lütfen bir issue açın.

---

**Önemli Uyarı:** Bu bot Roblox grup yönetimi için güçlü yetkiler gerektirir. Güvenilir kişilere verin!
