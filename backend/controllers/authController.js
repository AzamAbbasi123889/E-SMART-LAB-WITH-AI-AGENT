const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDB } = require('../config/db');

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        const existing = await getDB().collection('users').where('email', '==', email).get();
        if (!existing.empty) return res.status(400).json({ message: 'User already exists' });

        const hashed = await bcrypt.hash(password, 10);

        // Save user to Firestore
        const userRef = await getDB().collection('users').add({
            name,
            email,
            password: hashed,
            role: role || 'student',
            createdAt: new Date()
        });

        const token = jwt.sign(
            { userId: userRef.id, role: role || 'student' },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({ 
            message: 'User registered successfully',
            token,
            user: { name, email, role: role || 'student' }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const snapshot = await getDB().collection('users').where('email', '==', email).get();
        if (snapshot.empty) return res.status(400).json({ message: 'User not found' });

        const userDoc = snapshot.docs[0];
        const user = userDoc.data();

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Wrong password' });

        const token = jwt.sign(
            { userId: userDoc.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        res.json({ 
            token, 
            user: { name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};