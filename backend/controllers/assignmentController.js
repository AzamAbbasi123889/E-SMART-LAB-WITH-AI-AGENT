const { getDB } = require('../config/db');

// Get all assignments
exports.getAssignments = async (req, res) => {
    try {
        const snapshot = await getDB().collection('assignments').get();
        const assignments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get single assignment
exports.getAssignment = async (req, res) => {
    try {
        const doc = await getDB().collection('assignments').doc(req.params.id).get();
        if (!doc.exists) return res.status(404).json({ message: 'Assignment not found' });
        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Add assignment (Faculty only)
exports.addAssignment = async (req, res) => {
    try {
        const { title, subject, description, difficulty, deadline, tasks, tags } = req.body;
        await getDB().collection('assignments').add({
            title, subject, description, difficulty, deadline, tasks, tags,
            createdBy: req.user.userId,
            createdAt: new Date()
        });
        res.status(201).json({ message: 'Assignment added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Delete assignment (Faculty only)
exports.deleteAssignment = async (req, res) => {
    try {
        await getDB().collection('assignments').doc(req.params.id).delete();
        res.json({ message: 'Assignment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
