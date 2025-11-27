const express = require('express');
const router = express.Router();
const PracticeSession = require('../models/PracticeSession');
const auth = require('../middleware/auth');

// Save a practice session
router.post('/', auth, async (req, res) => {
  try {
    const { rotationType, rotationNumber, score, total, feedback } = req.body;
    
    const percentage = Math.round((score / total) * 100);
    
    const session = new PracticeSession({
      userId: req.user.id,
      rotationType,
      rotationNumber,
      score,
      total,
      percentage,
      feedback
    });
    
    await session.save();
    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's practice history
router.get('/history', auth, async (req, res) => {
  try {
    const { rotationType, limit = 50 } = req.query;
    
    const query = { userId: req.user.id };
    if (rotationType) {
      query.rotationType = rotationType;
    }
    
    const sessions = await PracticeSession.find(query)
      .sort({ completedAt: -1 })
      .limit(parseInt(limit))
      .select('-__v');
    
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const sessions = await PracticeSession.find({ userId: req.user.id });
    
    if (sessions.length === 0) {
      return res.json({
        totalSessions: 0,
        averageScore: 0,
        bestScore: 0,
        rotationsCompleted: 0,
        byRotationType: {}
      });
    }
    
    const totalSessions = sessions.length;
    const averageScore = sessions.reduce((sum, s) => sum + s.percentage, 0) / totalSessions;
    const bestScore = Math.max(...sessions.map(s => s.percentage));
    const rotationsCompleted = new Set(
      sessions.map(s => `${s.rotationType}-${s.rotationNumber}`)
    ).size;
    
    // Stats by rotation type
    const byRotationType = {};
    ['5-1', '6-2'].forEach(type => {
      const typeSessions = sessions.filter(s => s.rotationType === type);
      if (typeSessions.length > 0) {
        byRotationType[type] = {
          totalSessions: typeSessions.length,
          averageScore: typeSessions.reduce((sum, s) => sum + s.percentage, 0) / typeSessions.length,
          bestScore: Math.max(...typeSessions.map(s => s.percentage))
        };
      }
    });
    
    res.json({
      totalSessions,
      averageScore: Math.round(averageScore),
      bestScore,
      rotationsCompleted,
      byRotationType
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const { rotationType, limit = 10 } = req.query;
    
    const query = {};
    if (rotationType) {
      query.rotationType = rotationType;
    }
    
    // Get best score per user
    const leaderboard = await PracticeSession.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$userId',
          bestScore: { $max: '$percentage' },
          totalSessions: { $sum: 1 },
          lastPlayed: { $max: '$completedAt' }
        }
      },
      { $sort: { bestScore: -1 } },
      { $limit: parseInt(limit) },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      {
        $project: {
          username: '$user.username',
          bestScore: 1,
          totalSessions: 1,
          lastPlayed: 1
        }
      }
    ]);
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

