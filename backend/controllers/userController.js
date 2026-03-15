const { getDB } = require('../config/db');

exports.getProfile = async (req, res) => {
    try {
        const userDoc = await getDB().collection('users').doc(req.user.userId).get();
        if (!userDoc.exists) return res.status(404).json({ message: 'User not found' });
        const user = userDoc.data();
        delete user.password;
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.studentDashboard = async (req, res) => {
    res.json({ message: `Welcome Student ${req.user.userId}` });
};

exports.facultyDashboard = async (req, res) => {
    res.json({ message: `Welcome Faculty ${req.user.userId}` });
};

exports.getAllSubmissions = async (req, res) => {
    try {
        const snapshot = await getDB().collection('submissions').orderBy('timestamp', 'desc').get();
        const submissions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(submissions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};