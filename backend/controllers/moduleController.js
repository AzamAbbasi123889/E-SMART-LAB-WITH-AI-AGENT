const { getDB } = require('../config/db');

// Get all modules
exports.getModules = async (req, res) => {
    try {
        const snapshot = await getDB().collection('modules').get();
        const modules = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(modules);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get single module
exports.getModule = async (req, res) => {
    try {
        const doc = await getDB().collection('modules').doc(req.params.id).get();
        if (!doc.exists) return res.status(404).json({ message: 'Module not found' });
        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Add module (Faculty only)
exports.addModule = async (req, res) => {
    try {
        const { title, category, difficulty, duration, description, sections, prerequisites } = req.body;
        await getDB().collection('modules').add({
            title, category, difficulty, duration, description, sections, prerequisites,
            createdBy: req.user.userId,
            createdAt: new Date()
        });
        res.status(201).json({ message: 'Module added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Delete module (Faculty only)
exports.deleteModule = async (req, res) => {
    try {
        await getDB().collection('modules').doc(req.params.id).delete();
        res.json({ message: 'Module deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
