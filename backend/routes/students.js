const express = require('express');
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/students
// @desc    Get all students
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const students = await Student.find()
      .populate('addedBy', 'name empid')
      .sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/students
// @desc    Add a new student
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name, addr, stream, year } = req.body;

    if (!name || !addr || !stream || !year) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const student = await Student.create({
      name,
      addr,
      stream,
      year,
      addedBy: req.user._id,
    });

    const populated = await student.populate('addedBy', 'name empid');
    res.status(201).json(populated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/students/:id
// @desc    Delete a student
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await student.deleteOne();
    res.json({ message: 'Student removed successfully', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
