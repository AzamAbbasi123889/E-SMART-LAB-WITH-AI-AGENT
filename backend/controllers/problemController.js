const { getDB } = require('../config/db');

// Add new problem (Faculty only)
exports.addProblem = async (req, res) => {
    try {
        const { title, description, difficulty, tags, testCases } = req.body;
        await getDB().collection('problems').add({
            title,
            description,
            difficulty,
            tags,
            testCases,
            createdBy: req.user.userId,
            createdAt: new Date()
        });
        res.status(201).json({ message: 'Problem added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get all problems (Everyone)
exports.getProblems = async (req, res) => {
    try {
        const snapshot = await getDB().collection('problems').get();
        const problems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get single problem (Everyone)
exports.getProblem = async (req, res) => {
    try {
        const doc = await getDB().collection('problems').doc(req.params.id).get();
        if (!doc.exists) return res.status(404).json({ message: 'Problem not found' });
        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Delete problem (Faculty only)
exports.deleteProblem = async (req, res) => {
    try {
        await getDB().collection('problems').doc(req.params.id).delete();
        res.json({ message: 'Problem deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};