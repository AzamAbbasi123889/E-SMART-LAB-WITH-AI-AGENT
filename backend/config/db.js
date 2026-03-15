const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json');

let db;

const connectDB = () => {
    try {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        db = admin.firestore();
        console.log('Firebase Connected ✅');
    } catch (error) {
        console.log('DB Error:', error);
        process.exit(1);
    }
};

const getDB = () => db;

module.exports = { connectDB, getDB };