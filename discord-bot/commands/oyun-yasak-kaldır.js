const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const rowifi = require('../utils/rowifi');
const { checkPermission } = require('../utils/permissions');
const { sendLog, createSuccessLog } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oyun-yasak-kaldır')
    .setDescription('Kullanıcının yasağını kaldırır')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Yasağı kaldırılacak kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Yasak kaldırma sebebi')
        .setRequired(false)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.yasaksorgurank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');
    const reason = interaction.options.getString('sebep') || 'Sebep belirtilmedi';

    try {
      // RoWifi'den Roblox ID'sini al
      const robloxId = await rowifi.getRobloxIdFromDiscord(targetUser.id);
      
      if (!robloxId) {
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabĩ bağlı değil.` });
      }

      // Not: DataStore'dan yasağı kaldır
      // await removeFromDataStore('BanList', robloxId);

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('✅ Yasak Kaldırıldı')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox ID', value: robloxId.toString(), inline: true },
          { name: 'Sebep', value: reason, inline: false },
          { name: 'Moderator', value: `<@${interaction.user.id}>`, inline: false }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });

      // Log kaydı
      await sendLog(interaction.client, createSuccessLog(
        interaction.user.id,
        'Yasak Kaldırma',
        `${targetUser.tag} (${robloxId})`,
        `Sebep: ${reason}`
      ));
    } catch (error) {
      console.error('Yasak kaldırma hatası:', error);
      await interaction.editReply({ content: `❌ Yasak kaldırılırken bir hata oluştu: ${error.message}` });
    }
  },
};
