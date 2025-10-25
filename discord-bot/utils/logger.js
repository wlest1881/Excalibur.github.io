const { EmbedBuilder } = require('discord.js');
const config = require('../config');

// Log kanalına mesaj gönder
async function sendLog(client, logData) {
  try {
    const logChannel = await client.channels.fetch(config.logChannelId);
    if (!logChannel) return;

    const embed = new EmbedBuilder()
      .setColor(logData.color || '#0099ff')
      .setTitle(logData.title || 'Log Kaydı')
      .setTimestamp();

    if (logData.description) {
      embed.setDescription(logData.description);
    }

    if (logData.fields) {
      embed.addFields(logData.fields);
    }

    if (logData.footer) {
      embed.setFooter({ text: logData.footer });
    }

    await logChannel.send({ embeds: [embed] });
  } catch (error) {
    console.error('Log gönderme hatası:', error);
  }
}

// Başarı log'u
function createSuccessLog(executor, action, target, details = '') {
  return {
    color: '#00ff00',
    title: '✅ İşlem Başarılı',
    fields: [
      { name: 'İşlemi Yapan', value: `<@${executor}>`, inline: true },
      { name: 'İşlem', value: action, inline: true },
      { name: 'Hedef', value: target, inline: true },
    ],
    description: details,
    footer: `Tarih: ${new Date().toLocaleString('tr-TR')}`
  };
}

// Hata log'u
function createErrorLog(executor, action, error) {
  return {
    color: '#ff0000',
    title: '❌ Hata',
    fields: [
      { name: 'İşlemi Yapan', value: `<@${executor}>`, inline: true },
      { name: 'İşlem', value: action, inline: true },
    ],
    description: `Hata: ${error}`,
    footer: `Tarih: ${new Date().toLocaleString('tr-TR')}`
  };
}

// Rütbe değişikliği log'u
function createRankChangeLog(executor, target, oldRank, newRank, action) {
  return {
    color: '#ffaa00',
    title: '🔄 Rütbe Değişikliği',
    fields: [
      { name: 'İşlemi Yapan', value: `<@${executor}>`, inline: true },
      { name: 'İşlem', value: action, inline: true },
      { name: 'Hedef Kullanıcı', value: target, inline: false },
      { name: 'Eski Rütbe', value: oldRank, inline: true },
      { name: 'Yeni Rütbe', value: newRank, inline: true },
    ],
    footer: `Tarih: ${new Date().toLocaleString('tr-TR')}`
  };
}

module.exports = {
  sendLog,
  createSuccessLog,
  createErrorLog,
  createRankChangeLog
};
