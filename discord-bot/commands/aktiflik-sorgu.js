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
            { name: '👥 Ziyaret', value: gameData.visits.toLocaleString('tr-TR'), inline: true },
            { name: '⭐ Favoriler', value: gameData.favoritedCount.toLocaleString('tr-TR'), inline: true },
            { name: '🔼 Beğeni Oranı', value: `${Math.round((gameData.upVotes / (gameData.upVotes + gameData.downVotes)) * 100)}%`, inline: true },
            { name: '📊 Oluşturulma', value: new Date(gameData.created).toLocaleDateString('tr-TR'), inline: true },
            { name: '📝 Güncelleme', value: new Date(gameData.updated).toLocaleDateString('tr-TR'), inline: true },
          )
          .setDescription(gameData.description || 'Açıklama yok')
          .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
      } else {
        await interaction.editReply({ content: '❌ Oyun bilgileri alınamadı.' });
      }
    } catch (error) {
      console.error('Aktiflik sorgulama hatası:', error);
      await interaction.editReply({ content: '❌ Aktiflik sorgulanırken bir hata oluştu.' });
    }
  },
};
