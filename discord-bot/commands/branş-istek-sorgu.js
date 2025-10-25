const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-istek-sorgu')
    .setDescription('Bekleyen branş isteklerini sorgular'),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    // Not: Branş isteklerini veritabanından çek
    const requests = []; // Placeholder

    if (requests.length === 0) {
      return interaction.editReply({ content: '✅ Bekleyen branş isteği bulunmamaktadır.' });
    }

    const embed = new EmbedBuilder()
      .setColor('#ffaa00')
      .setTitle('📝 Bekleyen Branş İstekleri')
      .setDescription('Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
