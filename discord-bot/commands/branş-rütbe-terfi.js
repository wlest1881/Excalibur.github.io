const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-rütbe-terfi')
    .setDescription('Branş içinde terfi ettirir')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Terfi edilecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('branş')
        .setDescription('Branş adı')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeTerfiRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');
    const branch = interaction.options.getString('branş');

    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setTitle('⬆️ Branş İçi Terfi')
      .addFields(
        { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Branş', value: branch, inline: true },
        { name: 'İşlemi Yapan', value: `<@${interaction.user.id}>`, inline: false }
      )
      .setDescription('Not: Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
