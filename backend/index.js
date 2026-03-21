const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const DailyScore = require('./models/DailyScore');

const app = express();
const PORT = process.env.PORT || 5000;
const path = require('path');

app.use(cors());
app.use(express.json());

// Serve static files from the React app dist folder
app.use(express.static(path.join(__dirname, '../frontend/dist')));

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ Failed to connect to MongoDB', err));

const SECRET_KEY = process.env.SECRET_KEY || 'LOGIC_LOOPER_V1';

/**
 * Deterministic seed generation (matches client-side logic)
 */
function generateSeed(dateStr) {
  const hash = crypto.createHash('sha256').update(dateStr + SECRET_KEY).digest('hex');
  return parseInt(hash.slice(0, 8), 16);
}

function getPuzzleTypeForDate(dateStr) {
  const seed = generateSeed(dateStr);
  const types = ['number-matrix', 'pattern-match', 'logical-sequence', 'word-scramble'];
  return types[seed % types.length];
}

// Mock Auth Middleware
const authMiddleware = async (req, res, next) => {
  let userId = req.headers['x-user-id'];
  
  if (!userId) {
    let guestUser = await User.findById('guest-id-123');
    if (!guestUser) {
      guestUser = await User.create({
        _id: 'guest-id-123',
        name: 'Guest Player',
        isGuest: true
      });
    }
    userId = guestUser._id;
  }
  
  req.userId = userId;
  next();
};

// --- API Endpoints ---

// Auth endpoints
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      isGuest: false
    });

    res.json({ success: true, user: { id: newUser._id, name: newUser.name, email: newUser.email } });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Missing email or password' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    res.json({ success: true, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Get Puzzle of the Day Configuration
app.get('/api/daily-puzzle', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const type = getPuzzleTypeForDate(today);
  const seed = generateSeed(today);
  
  res.json({
    date: today,
    type,
    seed,
    version: 'v1'
  });
});

// Get Global Leaderboard (Ranked by AvgTime asc, AvgScore desc)
app.get('/api/leaderboard', async (req, res) => {
  try {
    // 1. Group all DailyScores by userId to calculate average time and average score globally
    // 2. Lookup the User document to get name and isGuest status
    // 3. Sort by average time ascending (lower is better), then average score descending (higher is better)
    const topPerformers = await DailyScore.aggregate([
      {
        $group: {
          _id: '$userId',
          avgTime: { $avg: '$timeTaken' },
          avgScore: { $avg: '$score' },
          totalSolved: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users', // Mongoose usually pluralizes 'User' to 'users'
          localField: '_id',
          foreignField: '_id',
          as: 'userDetails'
        }
      },
      {
        $unwind: '$userDetails'
      },
      {
        $match: { 'userDetails.isGuest': false } // Only show registered users on global leaderboard? Optional, let's include guests or no? Yes, let's include everyone, but user might want genuine competitors. Let's include everyone.
      },
      {
        $sort: {
          avgTime: 1,      // Fastest average time first
          avgScore: -1     // Highest average score second
        }
      },
      {
        $limit: 50 // top 50
      }
    ]);

    const formatted = topPerformers.map((p, i) => {
      // Calculate accuracy (Assuming score max is 100 per puzzle)
      // If logic-looper max score is different, we can just display avgScore
      return {
        rank: i + 1,
        name: p.userDetails.name || 'Unknown Player',
        avgScore: Math.round(p.avgScore),
        avgTime: Math.round(p.avgTime),
        totalSolved: p.totalSolved,
        isGuest: p.userDetails.isGuest
      };
    });

    res.json(formatted);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Sync Daily Score
app.post('/api/sync/daily-scores', authMiddleware, async (req, res) => {
  const { date, score, timeTaken, difficulty } = req.body;
  const userId = req.userId;

  if (!date || score === undefined || !timeTaken || !difficulty) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const today = new Date().toISOString().split('T')[0];
  if (date > today) {
    return res.status(400).json({ error: 'Cannot sync future dates' });
  }

  try {
    const dailyScore = await DailyScore.findOneAndUpdate(
      { userId, date },
      { score, timeTaken, difficulty, syncedAt: new Date() },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    const userScores = await DailyScore.find({ userId }).select('score');

    const totalSolved = userScores.length;
    const avgScore = totalSolved > 0 
      ? userScores.reduce((sum, s) => sum + s.score, 0) / totalSolved 
      : 0;

    const user = await User.findByIdAndUpdate(
      userId,
      { totalSolved, avgScore },
      { new: true }
    );

    res.json({ success: true, data: { dailyScore, user } });
  } catch (error) {
    console.error('Sync error:', error);
    res.status(500).json({ error: 'Internal server error during sync' });
  }
});

// Get User Profile & Stats
app.get('/api/user/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const scores = await DailyScore.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(365);
      
    const userData = user.toJSON();
    userData.scores = scores.map(s => s.toJSON());

    res.json(userData);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Catch-all to serve React's index.html for any other routes
app.get('/*path', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
