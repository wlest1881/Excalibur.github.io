const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('süre-sınır-bilgi')
    .setDescription('Roblox API rate limit bilgilerini gösterir'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setColor('#ffaa00')
      .setTitle('⏱️ Rate Limit Bilgisi')
      .setDescription('Roblox API kullanım limitleri hakkında bilgi')
      .addFields(
        { name: 'Grup İşlemleri', value: 'Dakikada 60 istek', inline: true },
        { name: 'Kullanıcı Sorgusu', value: 'Dakikada 100 istek', inline: true },
        { name: 'Öneriler', value: '- Çok fazla istek yapmayın\n- Toplu işlemler arasında bekleyin\n- Hata durumunda tekrar deneme süresini artırın', inline: false }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
