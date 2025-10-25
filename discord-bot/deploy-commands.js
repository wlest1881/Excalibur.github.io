const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Komutları yükle
for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ('data' in command && 'execute' in command) {
    commands.push(command.data.toJSON());
    console.log(`✅ Komut eklendi: ${command.data.name}`);
  } else {
    console.log(`⚠️ [UYARI] ${filePath} dosyasında "data" veya "execute" özelliği eksik.`);
  }
}

// REST API ile komutları kaydet
const rest = new REST({ version: '10' }).setToken(config.TOKEN);

(async () => {
  try {
    console.log(`\n🔄 ${commands.length} slash komutu kaydediliyor...\n`);

    // Sadece belirli bir sunucuya komut kaydetme (hızlı güncelleme)
    const data = await rest.put(
      Routes.applicationGuildCommands(config.CLIENT_ID, config.GUILD_ID),
      { body: commands },
    );

    console.log(`✅ Başarıyla ${data.length} slash komutu kaydedildi!\n`);
    console.log('Kaydedilen komutlar:');
    data.forEach(cmd => {
      console.log(`  - /${cmd.name}`);
    });
    
    console.log('\n✅ Komutlar Discord sunucunuzda kullanıma hazır!');
    console.log('\n🔗 Global komutlar için (tüm sunucularda), aşağıdaki kodu kullanın:');
    console.log('Routes.applicationCommands(config.CLIENT_ID)\n');
  } catch (error) {
    console.error('❌ Komutlar kaydedilirken hata oluştu:', error);
  }
})();
