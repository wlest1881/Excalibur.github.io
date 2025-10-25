const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const axios = require('axios');
const rowifi = require('../utils/rowifi');
const { checkPermission } = require('../utils/permissions');
const { sendLog, createSuccessLog } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oyun-yasakla')
    .setDescription('Kullanıcıyı oyunda yasaklar')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Yasaklanacak kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('süre')
        .setDescription('Yasak süresi (saat cinsinden, 0 = kalıcı)')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Yasak sebebi')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.yasaksorgurank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');
    const duration = interaction.options.getString('süre');
    const reason = interaction.options.getString('sebep');

    try {
      // RoWifi'den Roblox ID'sini al
      const robloxId = await rowifi.getRobloxIdFromDiscord(targetUser.id);
      
      if (!robloxId) {
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabı bağlı değil.` });
      }

      // Not: Oyun içi yasak sistemi için DataStore API kullanmanız gerekir
      // Bu örnek bir placeholder'dir. Gerçek uygulamada DataStore'a yazmanız gerekir.

      const banData = {
        userId: robloxId,
        moderator: interaction.user.tag,
        reason: reason,
        duration: duration,
        timestamp: Date.now(),
        permanent: duration === '0'
      };

      // Buraya DataStore kaydetme işlemi eklenmelidir
      // Örnek: await saveToDataStore('BanList', robloxId, banData);

      const embed = new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('🚫 Oyunda Yasaklandı')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox ID', value: robloxId.toString(), inline: true },
          { name: 'Süre', value: duration === '0' ? 'Kalıcı' : `${duration} saat`, inline: true },
          { name: 'Sebep', value: reason, inline: false },
          { name: 'Moderator', value: `<@${interaction.user.id}>`, inline: false }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });

      // Log kaydı
      await sendLog(interaction.client, createSuccessLog(
        interaction.user.id,
        'Oyun Yasağı',
        `${targetUser.tag} (${robloxId})`,
        `Süre: ${duration === '0' ? 'Kalıcı' : duration + ' saat'} - Sebep: ${reason}`
      ));
    } catch (error) {
      console.error('Yasaklama hatası:', error);
      await interaction.editReply({ content: `❌ Yasaklama sırasında bir hata oluştu: ${error.message}` });
    }
  },
};
