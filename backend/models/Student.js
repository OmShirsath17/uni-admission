const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  addr: {
    type: String,
    required: true,
    trim: true,
  },
  stream: {
    type: String,
    required: true,
    enum: ['Science', 'Commerce', 'Arts', 'Engineering', 'Medicine', 'Law', 'Management'],
  },
  year: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
