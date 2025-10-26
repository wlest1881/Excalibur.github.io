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
      let gameData = null;
      let errorMessage = '';

      // Yöntem 1: Universe ID ile deneme
      try {
        const response1 = await axios.get(`https://games.roblox.com/v1/games?universeIds=${config.UNIVERSE_ID}`);
        if (response1.data && response1.data.data && response1.data.data.length > 0) {
          gameData = response1.data.data[0];
        }
      } catch (err) {
        errorMessage += `Universe ID hatası: ${err.message}\n`;
      }

      // Yöntem 2: Eğer Universe ID çalışmazsa, detay API'sini dene
      if (!gameData && config.UNIVERSE_ID) {
        try {
          const response2 = await axios.get(`https://games.roblox.com/v1/games/${config.UNIVERSE_ID}/game-passes`);
          // Detay bilgisi almayı dene
          const response3 = await axios.get(`https://games.roblox.com/v2/games/${config.UNIVERSE_ID}/media`);
          errorMessage += 'Alternatif API denenedi ancak tam veri alınamadı.\n';
        } catch (err) {
          errorMessage += `Detay API hatası: ${err.message}\n`;
        }
      }

      // Eğer veri alınabildiyse göster
      if (gameData) {
        const embed = new EmbedBuilder()
          .setColor('#0099ff')
          .setTitle(`🎮 ${gameData.name || 'Oyun'}`)
          .setThumbnail(`https://www.roblox.com/asset-thumbnail/image?assetId=${gameData.rootPlaceId}&width=150&height=150`)
          .addFields(
            { name: '🟢 Aktif Oyuncu', value: (gameData.playing || 0).toString(), inline: true },
            { name: '👥 Ziyaret', value: (gameData.visits || 0).toLocaleString('tr-TR'), inline: true },
            { name: '⭐ Favoriler', value: (gameData.favoritedCount || 0).toLocaleString('tr-TR'), inline: true },
          );

        // Beğeni oranı varsa ekle
        if (gameData.upVotes && gameData.downVotes) {
          const likeRatio = Math.round((gameData.upVotes / (gameData.upVotes + gameData.downVotes)) * 100);
          embed.addFields({ name: '🔼 Beğeni Oranı', value: `${likeRatio}%`, inline: true });
        }

        // Tarih bilgileri varsa ekle
        if (gameData.created) {
          embed.addFields({ name: '📊 Oluşturulma', value: new Date(gameData.created).toLocaleDateString('tr-TR'), inline: true });
        }
        if (gameData.updated) {
          embed.addFields({ name: '📝 Güncelleme', value: new Date(gameData.updated).toLocaleDateString('tr-TR'), inline: true });
        }

        if (gameData.description) {
          embed.setDescription(gameData.description);
        }

        embed.setTimestamp();
        embed.setFooter({ text: `Universe ID: ${config.UNIVERSE_ID}` });

        await interaction.editReply({ embeds: [embed] });
      } else {
        // Hata mesajı göster
        const errorEmbed = new EmbedBuilder()
          .setColor('#ff0000')
          .setTitle('❌ Oyun Bilgileri Alınamadı')
          .setDescription(`Universe ID: \`${config.UNIVERSE_ID}\`\n\n**Olası Sebepler:**\n• Universe ID yanlış olabilir\n• Roblox API'si şu an erişilebilir değil\n• Oyun gizli/erişilemez durumda\n\n**Çözüm:**\n1. \`config.js\` dosyasında Universe ID'yi kontrol edin\n2. Oyununuzun sayfasına gidin ve URL'den Universe ID'yi doğrulayın\n3. Oyununun public olduğundan emin olun`)
          .addFields(
            { name: '🔍 Hata Detayları', value: errorMessage || 'API yanıt vermedi', inline: false }
          )
          .setTimestamp();

        await interaction.editReply({ embeds: [errorEmbed] });
      }
    } catch (error) {
      console.error('Aktiflik sorgulama hatası:', error);
      
      const errorEmbed = new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('❌ Hata Oluştu')
        .setDescription(`Aktiflik sorgulanırken bir hata oluştu.\n\n**Hata:** ${error.message}`)
        .addFields(
          { name: 'Universe ID', value: config.UNIVERSE_ID || 'Tanımlı değil', inline: true }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [errorEmbed] });
    }
  },
};
