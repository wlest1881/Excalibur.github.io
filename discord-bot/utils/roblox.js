const noblox = require('noblox.js');
const config = require('../config');

let isAuthenticated = false;

// Roblox'a giriş yap
async function authenticateRoblox() {
  if (isAuthenticated) return true;
  
  try {
    await noblox.setCookie(config.ROBLOX_COOKIE);
    const currentUser = await noblox.getCurrentUser();
    console.log(`✅ Roblox'a giriş yapıldı: ${currentUser.UserName}`);
    isAuthenticated = true;
    return true;
  } catch (error) {
    console.error('❌ Roblox kimlik doğrulama hatası:', error);
    return false;
  }
}

// Kullanıcının grup rütbesini al
async function getUserRankInGroup(userId) {
  try {
    const rank = await noblox.getRankInGroup(config.ROBLOX_GROUP_ID, userId);
    return rank;
  } catch (error) {
    console.error('Rütbe alma hatası:', error);
    return null;
  }
}

// Kullanıcının grup rolünü al
async function getUserRoleInGroup(userId) {
  try {
    const role = await noblox.getRankNameInGroup(config.ROBLOX_GROUP_ID, userId);
    return role;
  } catch (error) {
    console.error('Rol alma hatası:', error);
    return null;
  }
}

// Kullanıcının rütbesini değiştir
async function setUserRank(userId, rankId) {
  try {
    await noblox.setRank(config.ROBLOX_GROUP_ID, userId, rankId);
    return true;
  } catch (error) {
    console.error('Rütbe değiştirme hatası:', error);
    throw error;
  }
}

// Kullanıcıyı terfi ettir
async function promoteUser(userId) {
  try {
    const result = await noblox.promote(config.ROBLOX_GROUP_ID, userId);
    return result;
  } catch (error) {
    console.error('Terfi hatası:', error);
    throw error;
  }
}

// Kullanıcıyı tenzil et
async function demoteUser(userId) {
  try {
    const result = await noblox.demote(config.ROBLOX_GROUP_ID, userId);
    return result;
  } catch (error) {
    console.error('Tenzil hatası:', error);
    throw error;
  }
}

// Kullanıcıyı gruptan at
async function kickUserFromGroup(userId) {
  try {
    await noblox.exile(config.ROBLOX_GROUP_ID, userId);
    return true;
  } catch (error) {
    console.error('Gruptan atma hatası:', error);
    throw error;
  }
}

// Grup rollerini listele
async function getGroupRoles() {
  try {
    const roles = await noblox.getRoles(config.ROBLOX_GROUP_ID);
    return roles;
  } catch (error) {
    console.error('Roller alma hatası:', error);
    return [];
  }
}

// Kullanıcı bilgilerini al
async function getUserInfo(userId) {
  try {
    const userInfo = await noblox.getPlayerInfo(userId);
    return userInfo;
  } catch (error) {
    console.error('Kullanıcı bilgisi alma hatası:', error);
    return null;
  }
}

// Kullanıcı adından ID bul
async function getUserIdFromUsername(username) {
  try {
    const userId = await noblox.getIdFromUsername(username);
    return userId;
  } catch (error) {
    console.error('Kullanıcı ID bulma hatası:', error);
    return null;
  }
}

// Gamepass kontrolü
async function userOwnsGamepass(userId, gamepassId) {
  try {
    const owns = await noblox.getUserInfo(userId);
    // Not: Gamepass kontrolü için farklı API endpoint gerekebilir
    return false; // Placeholder
  } catch (error) {
    console.error('Gamepass kontrol hatası:', error);
    return false;
  }
}

module.exports = {
  authenticateRoblox,
  getUserRankInGroup,
  getUserRoleInGroup,
  setUserRank,
  promoteUser,
  demoteUser,
  kickUserFromGroup,
  getGroupRoles,
  getUserInfo,
  getUserIdFromUsername,
  userOwnsGamepass
};
