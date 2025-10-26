const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const axios = require('axios');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('aktiflik-sorgu')
    .setDescription('Oyunun aktifliğini sorgular'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.aktifliksorgurank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    try {
      // Roblox Oyun API'sinden aktif oyuncu sayısını al
      const response = await axios.get(`https://games.roblox.com/v1/games?universeIds=${config.UNIVERSE_ID}`);
      
      if (response.data && response.data.data && response.data.data.length > 0) {
        const gameData = response.data.data[0];
        
        const embed = new EmbedBuilder()
          .setColor('#0099ff')
          .setTitle(`🎮 ${gameData.name}`)
          .setThumbnail(`https://www.roblox.com/asset-thumbnail/image?assetId=${gameData.rootPlaceId}&width=150&height=150`)
          .addFields(
            { name: '🟢 Aktif Oyuncu', value: gameData.playing.toString(), inline: true },
            { name: '👥 Toplam Ziyaret', value: gameData.visits.toLocaleString('tr-TR'), inline: true },
            { name: '⭐ Favoriler', value: gameData.favoritedCount.toLocaleString('tr-TR'), inline: true },
            { name: '👤 Max Oyuncu', value: gameData.maxPlayers.toString(), inline: true },
            { name: '📊 Oluşturulma', value: new Date(gameData.created).toLocaleDateString('tr-TR'), inline: true },
            { name: '📝 Son Güncelleme', value: new Date(gameData.updated).toLocaleDateString('tr-TR'), inline: true },
          )
          .setDescription(gameData.description || 'Açıklama yok')
          .setFooter({ text: `Universe ID: ${config.UNIVERSE_ID} | Place ID: ${gameData.rootPlaceId}` })
          .setTimestamp();

        // Eğer oyun linki eklemek isterseniz
        embed.setURL(`https://www.roblox.com/games/${gameData.rootPlaceId}`);

        await interaction.editReply({ embeds: [embed] });
      } else {
        const errorEmbed = new EmbedBuilder()
          .setColor('#ff0000')
          .setTitle('❌ Oyun Bilgileri Alınamadı')
          .setDescription(`Universe ID: \`${config.UNIVERSE_ID}\`\n\nOyun bulunamadı veya erişilemiyor.`)
          .addFields(
            { name: '💡 Çözüm', value: '`config.js` dosyasında Universe ID\'yi kontrol edin veya oyununuzun public olduğundan emin olun.', inline: false }
          )
          .setTimestamp();

        await interaction.editReply({ embeds: [errorEmbed] });
      }
    } catch (error) {
      console.error('Aktiflik sorgulama hatası:', error);
      
      const errorEmbed = new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('❌ API Hatası')
        .setDescription(`Roblox API'sine erişilirken bir hata oluştu.\n\n**Hata:** ${error.message}`)
        .addFields(
          { name: 'Universe ID', value: config.UNIVERSE_ID || 'Tanımlı değil', inline: true },
          { name: 'Durum Kodu', value: error.response?.status?.toString() || 'Bilinmiyor', inline: true }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [errorEmbed] });
    }
  },
};

