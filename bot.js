const bedrock = require('bedrock-protocol');
const express = require('express');
const app = express();

// كود الخادم لإبقاء البوت مستيقظاً
app.get('/', (req, res) => {
    res.send('البوت يعمل بنجاح 24/7!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`الخادم يعمل على المنفذ ${PORT}`);
});

// إعدادات الاتصال بسيرفر أترنوس الخاص بك
function createBot() {
    const bot = bedrock.createClient({
        host: 'molb0.aternos.me',   // الآي بي الخاص بسيرفرك
        port: 54600,                // البورت الخاص بسيرفرك
        username: 'Bot_24_7',       // اسم البوت داخل اللعبة
        offline: true
    });

    bot.on('spawn', () => {
        console.log('كفو! البوت دخل السيرفر الآن بنجاح.');
    });

    bot.on('error', (err) => {
        console.log('حدث خطأ في الاتصال: ', err.message);
    });

    // إعادة الاتصال التلقائي في حال تم طرد البوت أو أغلق السيرفر مؤقتاً
    bot.on('close', () => {
        console.log('تم فصل البوت، جاري إعادة الاتصال بعد 10 ثوانٍ...');
        setTimeout(createBot, 10000);
    });
}

// تشغيل البوت للمرة الأولى
createBot();
