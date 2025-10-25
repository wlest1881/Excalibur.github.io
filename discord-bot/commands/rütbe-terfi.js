const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const roblox = require('../utils/roblox');
const rowifi = require('../utils/rowifi');
const { checkPermission, canModifyTarget } = require('../utils/permissions');
const { sendLog, createRankChangeLog } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rütbe-terfi')
    .setDescription('Kullanıcıyı terfi ettirir')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Terfi edilecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Terfi sebebi')
        .setRequired(false)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeTerfiRank);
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

      // Terfi ettir
      const result = await roblox.promoteUser(robloxId);
      const newRank = await roblox.getUserRankInGroup(robloxId);
      const newRole = await roblox.getUserRoleInGroup(robloxId);

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('⬆️ Terfi Edildi')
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
        `Terfi Edildi - Sebep: ${reason}`
      ));
    } catch (error) {
      console.error('Terfi hatası:', error);
      await interaction.editReply({ content: `❌ Terfi edilirken bir hata oluştu: ${error.message}` });
    }
  },
};
