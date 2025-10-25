const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('branşlardan-at')
    .setDescription('Kullanıcıyı branştan atar')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Branştan atılacak kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('branş')
        .setDescription('Branş adı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Atma sebebi')
        .setRequired(false)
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
    const reason = interaction.options.getString('sebep') || 'Sebep belirtilmedi';

    const embed = new EmbedBuilder()
      .setColor('#ff0000')
      .setTitle('❌ Branştan Atıldı')
      .addFields(
        { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
        { name: 'Branş', value: branch, inline: true },
        { name: 'Sebep', value: reason, inline: false },
        { name: 'İşlemi Yapan', value: `<@${interaction.user.id}>`, inline: false }
      )
      .setDescription('Not: Branş sistemi yapılandırması gerekiyor.')
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
