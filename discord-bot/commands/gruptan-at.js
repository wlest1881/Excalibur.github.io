const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const roblox = require('../utils/roblox');
const rowifi = require('../utils/rowifi');
const { checkPermission, canModifyTarget } = require('../utils/permissions');
const { sendLog, createSuccessLog } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('gruptan-at')
    .setDescription('Kullanıcıyı gruptan atar')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Gruptan atılacak kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('sebep')
        .setDescription('Gruptan atma sebebi')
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

      const userInfo = await roblox.getUserInfo(robloxId);

      // Kullanıcıyı gruptan at
      await roblox.kickUserFromGroup(robloxId);

      const embed = new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('❌ Gruptan Atıldı')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox', value: userInfo.username || robloxId.toString(), inline: true },
          { name: 'Sebep', value: reason, inline: false },
          { name: 'İşlemi Yapan', value: `<@${interaction.user.id}>`, inline: false }
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });

      // Log kaydı
      await sendLog(interaction.client, createSuccessLog(
        interaction.user.id,
        'Gruptan Atma',
        `${targetUser.tag} (${userInfo.username || robloxId})`,
        `Sebep: ${reason}`
      ));
    } catch (error) {
      console.error('Gruptan atma hatası:', error);
      await interaction.editReply({ content: `❌ Gruptan atılırken bir hata oluştu: ${error.message}` });
    }
  },
};
