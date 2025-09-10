// server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');
const borrowRoutes = require('./routes/borrowRecords');
const adminAuthRoutes = require('./routes/adminAuth');
const adminBooksRoutes = require('./routes/adminBooks');
const studentRoutes = require('./routes/student');
const adminDashboardRoutes = require('./routes/adminDashboard');
const adminUsersRoutes = require('./routes/adminUsers');
const adminIssueReturnRoutes = require('./routes/adminIssueReturn');

app.use('/api/admin', adminIssueReturnRoutes);
app.use('/api/admin/users', adminUsersRoutes);
app.use('/api/admin/dashboard', adminDashboardRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/admin/auth', adminAuthRoutes);      // login/signup for admin
app.use('/api/admin/books', adminBooksRoutes);     // admin book actions
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => res.send('Library Management System backend is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));