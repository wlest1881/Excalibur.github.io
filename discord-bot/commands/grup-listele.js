const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const roblox = require('../utils/roblox');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('grup-listele')
    .setDescription('Grup rütbelerini listeler'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    try {
      const roles = await roblox.getGroupRoles();
      
      if (!roles || roles.length === 0) {
        return interaction.editReply({ content: '❌ Grup rolleri alınamadı.' });
      }

      // Rolleri rütbe sırasına göre sırala
      roles.sort((a, b) => b.rank - a.rank);

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle(`📜 Grup Rütbeleri (Grup ID: ${config.ROBLOX_GROUP_ID})`)
        .setDescription(roles.map(role => `**${role.rank}** - ${role.name}`).join('\n'))
        .setTimestamp()
        .setFooter({ text: `Toplam ${roles.length} rütbe` });

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Grup rolleri listeleme hatası:', error);
      await interaction.editReply({ content: '❌ Grup rolleri listelen irken bir hata oluştu.' });
    }
  },
};
