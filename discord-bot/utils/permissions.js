const config = require('../config');
const roblox = require('./roblox');

// Kullanıcının yetki seviyesini kontrol et
async function checkPermission(interaction, requiredRank) {
  try {
    // Eğer Discord'da admin ise direkt izin ver
    if (interaction.member.permissions.has('Administrator')) {
      return { hasPermission: true, userRank: 255 };
    }

    // RoWifi'den Roblox ID'sini al
    const rowifi = require('./rowifi');
    const robloxId = await rowifi.getRobloxIdFromDiscord(interaction.user.id);
    
    if (!robloxId) {
      return { 
        hasPermission: false, 
        error: '❌ Roblox hesabınız bağlı değil. Lütfen `/verify` komutunu kullanarak hesabınızı bağlayın.',
        userRank: 0
      };
    }

    // Grup rütbesini kontrol et
    const userRank = await roblox.getUserRankInGroup(robloxId);
    
    if (userRank === null) {
      return { 
        hasPermission: false, 
        error: '❌ Rütbe bilgisi alınamadı.',
        userRank: 0
      };
    }

    if (userRank < requiredRank) {
      return { 
        hasPermission: false, 
        error: `❌ Bu komutu kullanmak için en az ${requiredRank} rütbesine sahip olmalısınız. Mevcut rütbeniz: ${userRank}`,
        userRank: userRank
      };
    }

    return { hasPermission: true, userRank: userRank, robloxId: robloxId };
  } catch (error) {
    console.error('Yetki kontrol hatası:', error);
    return { 
      hasPermission: false, 
      error: '❌ Yetki kontrolü sırasında bir hata oluştu.',
      userRank: 0
    };
  }
}

// Hedef kullanıcının rütbesinin değiştirilebilir olup olmadığını kontrol et
async function canModifyTarget(executorRank, targetUserId) {
  try {
    const targetRank = await roblox.getUserRankInGroup(targetUserId);
    
    if (targetRank === null) {
      return { canModify: false, error: 'Hedef kullanıcının rütbesi alınamadı.' };
    }

    if (targetRank >= executorRank) {
      return { 
        canModify: false, 
        error: `❌ Sizden yüksek veya eşit rütbedeki kullanıcıları değiştiremezsiniz. (Hedef rütbe: ${targetRank}, Sizin rütbeniz: ${executorRank})`,
        targetRank: targetRank
      };
    }

    return { canModify: true, targetRank: targetRank };
  } catch (error) {
    console.error('Hedef kontrol hatası:', error);
    return { canModify: false, error: 'Kontrol sırasında bir hata oluştu.' };
  }
}

module.exports = {
  checkPermission,
  canModifyTarget
};
