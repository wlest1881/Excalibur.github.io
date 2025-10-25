const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const roblox = require('../utils/roblox');
const rowifi = require('../utils/rowifi');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rütbe-sorgu')
    .setDescription('Kullanıcının rütbe bilgilerini gösterir')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Sorgulanacak kullanıcı')
        .setRequired(false)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.rütbeSorguRank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı') || interaction.user;

    try {
      // RoWifi'den Roblox ID'sini al
      const robloxId = await rowifi.getRobloxIdFromDiscord(targetUser.id);
      
      if (!robloxId) {
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabı bağlı değil.` });
      }

      // Kullanıcı bilgilerini al
      const userInfo = await roblox.getUserInfo(robloxId);
      const userRank = await roblox.getUserRankInGroup(robloxId);
      const userRole = await roblox.getUserRoleInGroup(robloxId);

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle(`👤 Rütbe Bilgisi`)
        .setThumbnail(`https://www.roblox.com/headshot-thumbnail/image?userId=${robloxId}&width=150&height=150&format=png`)
        .addFields(
          { name: 'Discord', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox Kullanıcı Adı', value: userInfo.username || 'Bilinmiyor', inline: true },
          { name: 'Roblox ID', value: robloxId.toString(), inline: true },
          { name: 'Rütbe', value: userRank !== null ? userRank.toString() : 'Bilinmiyor', inline: true },
          { name: 'Rol', value: userRole || 'Bilinmiyor', inline: true },
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Rütbe sorgulama hatası:', error);
      await interaction.editReply({ content: '❌ Rütbe sorgulanırken bir hata oluştu.' });
    }
  },
};
