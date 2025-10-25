const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const roblox = require('../utils/roblox');
const rowifi = require('../utils/rowifi');
const { checkPermission, canModifyTarget } = require('../utils/permissions');
const { sendLog, createRankChangeLog } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rütbe-tenzil')
    .setDescription('Kullanıcıyı tenzil eder')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Tenzil edilecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Tenzil sebebi')
        .setRequired(false)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeRdRank);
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
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabı bağlı değil.` });
      }

      // Hedef kullanıcıyı değiştirebilir mi kontrol et
      const canModify = await canModifyTarget(permission.userRank, robloxId);
      if (!canModify.canModify) {
        return interaction.editReply({ content: canModify.error });
      }

      const oldRank = canModify.targetRank;
      const oldRole = await roblox.getUserRoleInGroup(robloxId);

      // Tenzil et
      const result = await roblox.demoteUser(robloxId);
      const newRank = await roblox.getUserRankInGroup(robloxId);
      const newRole = await roblox.getUserRoleInGroup(robloxId);

      const embed = new EmbedBuilder()
        .setColor('#ff9900')
        .setTitle('⬇️ Tenzil Edildi')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Eski Rütbe', value: `${oldRank} (${oldRole})`, inline: true },
          { name: 'Yeni Rütbe', value: `${newRank} (${newRole})`, inline: true },
          { name: 'Sebep', value: reason, inline: false },
          { name: 'İşlemi Yapan', value: `<@${interaction.user.id}>`, inline: false }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });

      // Log kaydı
      await sendLog(interaction.client, createRankChangeLog(
        interaction.user.id,
        `${targetUser.tag} (${robloxId})`,
        `${oldRank} (${oldRole})`,
        `${newRank} (${newRole})`,
        `Tenzil Edildi - Sebep: ${reason}`
      ));
    } catch (error) {
      console.error('Tenzil hatası:', error);
      await interaction.editReply({ content: `❌ Tenzil edilirken bir hata oluştu: ${error.message}` });
    }
  },
};
