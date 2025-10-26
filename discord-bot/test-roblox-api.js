// Roblox API Test Script
const axios = require('axios');
const config = require('./config');

async function testRobloxAPI() {
  console.log('🔍 Roblox API Test Başlatılıyor...\n');
  
  console.log('📋 Config Bilgileri:');
  console.log(`  Universe ID: ${config.UNIVERSE_ID}`);
  console.log(`  Group ID: ${config.ROBLOX_GROUP_ID}`);
  console.log(`  Place ID: ${config.PLACE_ID || 'Tanımlı değil'}\n`);

  // Test 1: Universe ID ile oyun bilgisi
  console.log('🧪 Test 1: Universe ID ile oyun bilgisi');
  try {
    const response = await axios.get(`https://games.roblox.com/v1/games?universeIds=${config.UNIVERSE_ID}`);
    if (response.data && response.data.data && response.data.data.length > 0) {
      console.log('✅ Başarılı!');
      console.log(`   Oyun: ${response.data.data[0].name}`);
      console.log(`   Aktif: ${response.data.data[0].playing} oyuncu\n`);
    } else {
      console.log('❌ Oyun bulunamadı (data boş)\n');
    }
  } catch (error) {
    console.log(`❌ Hata: ${error.message}\n`);
  }

  // Test 2: Grup bilgisi
  console.log('🧪 Test 2: Grup bilgisi');
  try {
    const response = await axios.get(`https://groups.roblox.com/v1/groups/${config.ROBLOX_GROUP_ID}`);
    if (response.data) {
      console.log('✅ Başarılı!');
      console.log(`   Grup: ${response.data.name}`);
      console.log(`   Üye: ${response.data.memberCount} kişi\n`);
    }
  } catch (error) {
    console.log(`❌ Hata: ${error.message}\n`);
  }

  // Test 3: Place ID varsa test et
  if (config.PLACE_ID) {
    console.log('🧪 Test 3: Place ID ile detay bilgisi');
    try {
      const response = await axios.get(`https://games.roblox.com/v1/games/multiget-place-details?placeIds=${config.PLACE_ID}`);
      if (response.data && response.data.length > 0) {
        console.log('✅ Başarılı!');
        console.log(`   Place: ${response.data[0].name || 'İsimsiz'}`);
        console.log(`   Universe ID: ${response.data[0].universeId}\n`);
      }
    } catch (error) {
      console.log(`❌ Hata: ${error.message}\n`);
    }
  }

  console.log('\n📌 Öneriler:');
  console.log('1. Universe ID doğru mu kontrol edin');
  console.log('2. Oyununuzun sayfasına gidin ve doğru ID\'yi alın');
  console.log('3. Place ID ekleyerek tekrar deneyin (oyun URL\'sindeki ID)');
  console.log('\nÖrnek: roblox.com/games/123456789/oyun-adi');
  console.log('        Bu örnekte 123456789 Place ID\'dir\n');
}

testRobloxAPI();
