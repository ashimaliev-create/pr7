const mongoose = require('mongoose');


const DB_URL = `mongodb+srv://ilgizo:ilgiz12345@cluster0.5qfkhvq.mongodb.net/?appName=Cluster0`;

async function start() {
    try {
        await mongoose.connect(DB_URL);
        console.log('Подключено к базе для смены роли...');

        
        const result = await mongoose.connection.db.collection('users').updateOne(
            { username: 'user1' }, 
            { $set: { roles: ['ADMIN'] } }
        );

        if (result.modifiedCount > 0) {
            console.log('Успех! Пользователь user1 теперь ADMIN.');
        } else {
            console.log('Пользователь не найден или у него уже есть эта роль.');
        }

        await mongoose.disconnect();
        process.exit();
    } catch (e) {
        console.log('Ошибка:', e);
    }
}

start();