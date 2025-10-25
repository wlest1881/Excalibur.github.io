const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-listele')
    .setDescription('Grup içindeki branşları listeler'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    // Not: Branş sistemi genellikle özel bir sistem olduğundan,
    // bu kısım projeye özel bir API veya veritabanı gerektirebilir.
    // Şimdilik placeholder olarak bırakıyorum.

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🏛️ Branş Listesi')
      .setDescription('Branş sistemi yapılandırması gerekiyor.')
      .addFields(
        { name: 'Not', value: 'Bu özellik özel bir branş yönetim sistemi gerektirir.', inline: false }
      )
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
