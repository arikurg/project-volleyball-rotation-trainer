const mongoose = require('mongoose');

const practiceSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rotationType: {
    type: String,
    enum: ['5-1', '6-2'],
    required: true
  },
  rotationNumber: {
    type: Number,
    min: 1,
    max: 6,
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  total: {
    type: Number,
    required: true,
    min: 1
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  feedback: [{
    playerId: String,
    correct: Boolean,
    message: String,
    studyTip: String
  }],
  completedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
practiceSessionSchema.index({ userId: 1, completedAt: -1 });
practiceSessionSchema.index({ rotationType: 1, rotationNumber: 1 });

module.exports = mongoose.model('PracticeSession', practiceSessionSchema);

