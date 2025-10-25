const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branş-rütbe-değiştir')
    .setDescription('Branş içi rütbe değiştirir')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Rütbesi değiştirilecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('branş')
        .setDescription('Branş adı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('rütbe')
        .setDescription('Yeni rütbe')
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
    const rank = interaction.options.getString('rütbe');

    const embed = new EmbedBuilder()
      .setColor('#00ff00')
      .setTitle('✅ Branş Rütbesi Değiştirildi')
      .addFields(
        { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Branş', value: branch, inline: true },
        { name: 'Yeni Rütbe', value: rank, inline: true },
        { name: 'İşlemi Yapan', value: `<@${interaction.user.id}>`, inline: false }
      )
      .setDescription('Not: Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
