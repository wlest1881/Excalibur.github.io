const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const rowifi = require('../utils/rowifi');
const { checkPermission } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oyun-yasak-sorgu')
    .setDescription('Kullanıcının yasak durumunu sorgular')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Sorgulanacak kullanıcı')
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

    try {
      // RoWifi'den Roblox ID'sini al
      const robloxId = await rowifi.getRobloxIdFromDiscord(targetUser.id);
      
      if (!robloxId) {
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabı bağlı değil.` });
      }

      // Not: DataStore'dan yasak bilgilerini çekin
      // const banData = await getFromDataStore('BanList', robloxId);

      // Placeholder veri
      const isBanned = false; // Gerçek sorgudan gelecek

      const embed = new EmbedBuilder()
        .setColor(isBanned ? '#ff0000' : '#00ff00')
        .setTitle(isBanned ? '🚫 Yasak Var' : '✅ Yasak Yok')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox ID', value: robloxId.toString(), inline: true },
          { name: 'Durum', value: isBanned ? 'Yasaklı' : 'Aktif', inline: true },
        )
        .setTimestamp();

      if (isBanned) {
        // Yasak varsa detaylar ekle
        // embed.addFields(
        //   { name: 'Sebep', value: banData.reason, inline: false },
        //   { name: 'Moderator', value: banData.moderator, inline: true },
        //   { name: 'Tarih', value: new Date(banData.timestamp).toLocaleString('tr-TR'), inline: true }
        // );
      }

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Yasak sorgulama hatası:', error);
      await interaction.editReply({ content: '❌ Yasak sorgulanırken bir hata oluştu.' });
    }
  },
};
