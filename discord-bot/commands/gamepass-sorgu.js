const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');
const axios = require('axios');
const { checkPermission } = require('../utils/permissions');
const rowifi = require('../utils/rowifi');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('gamepass-sorgu')
    .setDescription('Bir kişinin gamepass sahipliğini kontrol eder')
    .addUserOption(option =>
      option.setName('kullanıcı')
        .setDescription('Kontrol edilecek kullanıcı')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('gamepass-id')
        .setDescription('Gamepass ID numarası')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Yetki kontrolü
    const permission = await checkPermission(interaction, config.ranks.aktifliksorgurank);
    if (!permission.hasPermission) {
      return interaction.reply({ content: permission.error, ephemeral: true });
    }

    await interaction.deferReply();

    const targetUser = interaction.options.getUser('kullanıcı');
    const gamepassId = interaction.options.getString('gamepass-id');

    try {
      // RoWifi'den Roblox ID'sini al
      const robloxId = await rowifi.getRobloxIdFromDiscord(targetUser.id);
      
      if (!robloxId) {
        return interaction.editReply({ content: `❌ ${targetUser.tag} kullanıcısının Roblox hesabı bağlı değil.` });
      }

      // Gamepass sahipliğini kontrol et
      const response = await axios.get(
        `https://inventory.roblox.com/v1/users/${robloxId}/items/GamePass/${gamepassId}`
      );

      const hasGamepass = response.data && response.data.data && response.data.data.length > 0;

      const embed = new EmbedBuilder()
        .setColor(hasGamepass ? '#00ff00' : '#ff0000')
        .setTitle(hasGamepass ? '✅ Gamepass Var' : '❌ Gamepass Yok')
        .addFields(
          { name: 'Kullanıcı', value: `<@${targetUser.id}>`, inline: true },
          { name: 'Roblox ID', value: robloxId.toString(), inline: true },
          { name: 'Gamepass ID', value: gamepassId, inline: true },
          { name: 'Durum', value: hasGamepass ? 'Sahip' : 'Sahip Değil', inline: false },
        )
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Gamepass sorgulama hatası:', error);
      await interaction.editReply({ content: '❌ Gamepass sorgulanırken bir hata oluştu.' });
    }
  },
};
