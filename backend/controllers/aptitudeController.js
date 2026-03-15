const { getDB } = require('../config/db');

// Get all aptitude questions (optionally filter by topic)
exports.getQuestions = async (req, res) => {
    try {
        let query = getDB().collection('aptitude');
        if (req.query.topic) {
            query = query.where('topic', '==', req.query.topic);
        }
        const snapshot = await query.get();
        const questions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get aptitude topics list
exports.getTopics = async (req, res) => {
    try {
        const snapshot = await getDB().collection('aptitude').get();
        const topics = [...new Set(snapshot.docs.map(doc => doc.data().topic).filter(Boolean))];
        res.json(topics);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Add aptitude question (Faculty only)
exports.addQuestion = async (req, res) => {
    try {
        const { question, options, answer, explanation, topic, difficulty } = req.body;
        await getDB().collection('aptitude').add({
            question, options, answer, explanation, topic, difficulty,
            createdBy: req.user.userId,
            createdAt: new Date()
        });
        res.status(201).json({ message: 'Question added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Bulk add aptitude questions (Faculty only)
exports.bulkAddQuestions = async (req, res) => {
    try {
        const { questions } = req.body;
        const batch = getDB().batch();
        questions.forEach(q => {
            const ref = getDB().collection('aptitude').doc();
            batch.set(ref, { ...q, createdBy: req.user.userId, createdAt: new Date() });
        });
        await batch.commit();
        res.status(201).json({ message: `${questions.length} questions added successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Delete aptitude question (Faculty only)
exports.deleteQuestion = async (req, res) => {
    try {
        await getDB().collection('aptitude').doc(req.params.id).delete();
        res.json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
