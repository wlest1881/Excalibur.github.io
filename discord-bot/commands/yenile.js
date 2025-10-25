const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const rowifi = require('../utils/rowifi');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('yenile')
    .setDescription('RoWifi verilerini yeniler')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Verileri yenilenecek kullanıcı')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');

    try {
      await rowifi.refreshRoWifiData(targetUser.id);

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('✅ Veriler Yenilendi')
        .setDescription(`${targetUser.tag} kullanıcısının RoWifi verileri başarıyla yenilendi.`)
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('RoWifi yenileme hatası:', error);
      await interaction.editReply({ content: '❌ Veriler yenilenirken bir hata oluştu.' });
    }
  },
};
