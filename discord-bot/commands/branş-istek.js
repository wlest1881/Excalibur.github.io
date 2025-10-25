const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-istek')
    .setDescription('Yeni branşa atma isteğini kabul eder')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Branşa eklenecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('branş')
        .setDescription('Branş adı')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeVerRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');
    const branch = interaction.options.getString('branş');

    // Not: Branş sistemi özel bir veritabanı veya sistem gerektirir
    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setTitle('✅ Branş İsteği Kabul Edildi')
      .addFields(
        { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Branş', value: branch, inline: true },
        { name: 'Onaylayan', value: `<@${interaction.user.id}>`, inline: false }
      )
      .setDescription('Not: Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
