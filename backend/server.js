const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get('/', (req, res) => {
    res.send('E-Smart Lab API Running ✅');
});

app.use('/api/auth', authRoutes);
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);
const problemRoutes = require('./routes/problemRoutes');
app.use('/api/problems', problemRoutes);
const aiRoutes = require('./routes/aiRoutes');
app.use('/api/ai', aiRoutes);
const submitRoutes = require('./routes/submitRoutes');
app.use('/api/submit', submitRoutes);

const moduleRoutes = require('./routes/moduleRoutes');
app.use('/api/modules', moduleRoutes);
const assignmentRoutes = require('./routes/assignmentRoutes');
app.use('/api/assignments', assignmentRoutes);
const aptitudeRoutes = require('./routes/aptitudeRoutes');
app.use('/api/aptitude', aptitudeRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});