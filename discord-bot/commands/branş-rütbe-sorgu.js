const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-rütbe-sorgu')
    .setDescription('Branş rütbe bilgilerini sorgular')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Sorgulanacak kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('branş')
        .setDescription('Branş adı')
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
    const branch = interaction.options.getString('branş');

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('👤 Branş Rütbe Bilgisi')
      .addFields(
        { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Branş', value: branch, inline: true },
        { name: 'Rütbe', value: 'Bilinmiyor', inline: true }
      )
      .setDescription('Not: Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
