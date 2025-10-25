const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oyun-yasak-listele')
    .setDescription('Aktif yasakları listeler'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.yasaksorgurank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    try {
      // Not: DataStore'dan tüm yasakları çek
      // const bans = await getAllFromDataStore('BanList');

      // Placeholder
      const bans = [];

      if (bans.length === 0) {
        return interaction.editReply({ content: '✅ Şu anda aktif yasak bulunmamaktadır.' });
      }

      const embed = new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('🚫 Aktif Yasaklar')
        .setDescription(bans.map((ban, index) => 
          `**${index + 1}.** Roblox ID: ${ban.userId}\nSebep: ${ban.reason}\nModerator: ${ban.moderator}`
        ).join('\n\n'))
        .setTimestamp()
        .setFooter({ text: `Toplam ${bans.length} yasak` });

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Yasak listeleme hatası:', error);
      await interaction.editReply({ content: '❌ Yasaklar listelenirken bir hata oluştu.' });
    }
  },
};
