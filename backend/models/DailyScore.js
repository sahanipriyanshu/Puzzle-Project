const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const dailyScoreSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: uuidv4
  },
  userId: {
    type: String,
    ref: 'User',
    required: true
  },
  date: {
    type: String, // Format: YYYY-MM-DD
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  timeTaken: {
    type: Number, // in seconds
    required: true
  },
  difficulty: {
    type: Number, // 1-5 scale
    required: true
  },
  syncedAt: {
    type: Date,
    default: Date.now
  }
});

// Compound unique index analogous to @@unique([userId, date]) in Prisma
dailyScoreSchema.index({ userId: 1, date: 1 }, { unique: true });

// Convert _id to id when sending JSON to match Prisma behavior
dailyScoreSchema.set('toJSON', {
  transform: function (doc, ret) {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('DailyScore', dailyScoreSchema);
