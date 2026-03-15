const mongoose = require('mongoose');

async function testConnection() {
    try {
        await mongoose.connect('mongodb+srv://abbasiazam246_db_user:0bhWQipTj2AyfwdS@cluster0.ktcylfk.mongodb.net/esmart_db?retryWrites=true&w=majority', {
            serverSelectionTimeoutMS: 5000
        });
        console.log('Connected successfully using mongodb+srv!');
        process.exit(0);
    } catch (err) {
        console.error('Connection failed:', err.message);
        process.exit(1);
    }
}

testConnection();
