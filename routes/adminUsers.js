// routes/adminUsers.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Student = require('../models/Student'); // You need to create this model
const Admin = require('../models/Admin'); // You already have this one

// Middleware to ensure user is an admin
const auth = (req, res, next) => {
    next();
};

// @route   POST /api/admin/users/add-student
// @desc    Admin adds a new student account
// @access  Private (Admin only)
router.post('/add-student', auth, async (req, res) => {
    try {
        const { usn, username, email, password } = req.body;

        // Check if student already exists
        let student = await Student.findOne({ email });
        if (student) {
            return res.status(400).json({ message: "Student with this email already exists." });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save the new student
        student = new Student({
            usn,
            username,
            email,
            password: hashedPassword
        });

        await student.save();
        res.status(201).json({ message: "Student account created successfully!", student });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET /api/admin/users
// @desc    Get all users (both students and admins)
// @access  Private (Admin only)
router.get('/', auth, async (req, res) => {
    try {
        const students = await Student.find().select('-password');
        const admins = await Admin.find().select('-password');

        res.status(200).json({ students, admins });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// Add other routes for updating or deleting users
// Add a new route for deleting a student by USN
// @route   DELETE /api/admin/users/delete-student/:usn
// @desc    Admin deletes a student account
// @access  Private (Admin only)
router.delete('/delete-student/:usn', auth, async (req, res) => {
    try {
        const { usn } = req.params;

        // Find and delete the student by their USN
        const student = await Student.findOneAndDelete({ usn });

        if (!student) {
            return res.status(404).json({ message: "Student not found." });
        }

        res.status(200).json({ message: "Student account deleted successfully!", student });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
