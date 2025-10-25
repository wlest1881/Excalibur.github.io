const { Client, Collection, GatewayIntentBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');
const roblox = require('./utils/roblox');

// Discord client oluştur
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
  ],
});

// Komutları yükle
client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ('data' in command && 'execute' in command) {
    client.commands.set(command.data.name, command);
    console.log(`✅ Komut yüklendi: ${command.data.name}`);
  } else {
    console.log(`⚠️ [UYARI] ${filePath} dosyasında "data" veya "execute" özelliği eksik.`);
  }
}

// Event'leri yükle
const eventsPath = path.join(__dirname, 'events');
if (fs.existsSync(eventsPath)) {
  const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = require(filePath);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }
    console.log(`✅ Event yüklendi: ${event.name}`);
  }
}

// Bot hazır olduğunda
client.once('ready', async () => {
  console.log('\n─'.repeat(50));
  console.log(`✅ Bot aktif: ${client.user.tag}`);
  console.log(`🔑 Client ID: ${client.user.id}`);
  console.log(`📊 Sunucu sayısı: ${client.guilds.cache.size}`);
  console.log(`📝 Komut sayısı: ${client.commands.size}`);
  console.log('\n🔄 Roblox kimlik doğrulanması başlatılıyor...');
  
  // Roblox'a giriş yap
  const authSuccess = await roblox.authenticateRoblox();
  if (authSuccess) {
    console.log('✅ Roblox kimlik doğrulaması başarılı!');
  } else {
    console.log('❌ Roblox kimlik doğrulaması başarısız! Lütfen cookie kontrol edin.');
  }
  
  console.log('\n✅ Bot hazır!');
  console.log('─'.repeat(50) + '\n');
  
  // Bot durumunu ayarla
  client.user.setActivity('Roblox Grup Yönetimi', { type: 'WATCHING' });
});

// Komut etkileşimlerini işle
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) {
    console.error(`❌ Komut bulunamadı: ${interaction.commandName}`);
    return;
  }

  try {
    await command.execute(interaction);
    console.log(`✅ ${interaction.user.tag} kullanıcısı "/${interaction.commandName}" komutunu kullandı.`);
  } catch (error) {
    console.error(`❌ Komut çalıştırma hatası (${interaction.commandName}):`, error);
    
    const errorMessage = { 
      content: '❌ Bu komutu çalıştırırken bir hata oluştu!', 
      ephemeral: true 
    };
    
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMessage);
    } else {
      await interaction.reply(errorMessage);
    }
  }
});

// Hata yakalama
client.on('error', error => {
  console.error('❌ Discord client hatası:', error);
});

process.on('unhandledRejection', error => {
  console.error('❌ İşlenmeyen Promise reddi:', error);
});

// Botu başlat
client.login(config.TOKEN);
