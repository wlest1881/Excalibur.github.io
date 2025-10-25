const axios = require('axios');
const config = require('../config');

const ROWIFI_API_BASE = 'https://api.rowifi.link/v2';

// RoWifi'den kullanıcının Roblox ID'sini al
async function getRobloxIdFromDiscord(discordUserId) {
  try {
    const response = await axios.get(
      `${ROWIFI_API_BASE}/guilds/${config.roWifiSettings.guildId}/members/${discordUserId}`,
      {
        headers: {
          'Authorization': config.roWifiSettings.token
        }
      }
    );
    
    if (response.data && response.data.roblox_id) {
      return response.data.roblox_id;
    }
    return null;
  } catch (error) {
    console.error('RoWifi API hatası:', error.message);
    return null;
  }
}

// RoWifi verilerini yenile
async function refreshRoWifiData(discordUserId) {
  try {
    const response = await axios.post(
      `${ROWIFI_API_BASE}/guilds/${config.roWifiSettings.guildId}/members/${discordUserId}/update`,
      {},
      {
        headers: {
          'Authorization': config.roWifiSettings.token
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('RoWifi yenileme hatası:', error.message);
    throw error;
  }
}

// Sunucudaki tüm bağlı kullanıcıları al
async function getAllVerifiedUsers() {
  try {
    const response = await axios.get(
      `${ROWIFI_API_BASE}/guilds/${config.roWifiSettings.guildId}/members`,
      {
        headers: {
          'Authorization': config.roWifiSettings.token
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Doğrulanmış kullanıcılar alma hatası:', error.message);
    return [];
  }
}

module.exports = {
  getRobloxIdFromDiscord,
  refreshRoWifiData,
  getAllVerifiedUsers
};
