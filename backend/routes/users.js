import express from 'express';
import Joi from 'joi';
import User from '../models/User.js';
import QuizSession from '../models/QuizSession.js';
import Battle from '../models/Battle.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(50),
  bio: Joi.string().max(200),
  avatar: Joi.string().allow('')
});

router.get('/me', authenticate, async (req, res) => {
  res.json({ user: req.user });
});

router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const { error, value } = updateProfileSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: value },
      { new: true }
    ).select('-passwordHash');

    res.json({ user });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', authenticate, async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [quizStats, battleStats] = await Promise.all([
      QuizSession.aggregate([
        { $match: { userId } },
        {
          $group: {
            _id: null,
            totalQuizzes: { $sum: 1 },
            totalCorrect: { $sum: '$correctAnswers' },
            totalWrong: { $sum: '$wrongAnswers' },
            totalTime: { $sum: '$timeTaken' },
            avgScore: { $avg: '$score' },
            bestScore: { $max: '$score' },
            categories: { $addToSet: '$category' }
          }
        }
      ]),
      Battle.aggregate([
        { $match: { $or: [{ player1: userId }, { player2: userId }], status: 'completed' } },
        {
          $group: {
            _id: null,
            totalBattles: { $sum: 1 },
            wins: { $sum: { $cond: [{ $eq: ['$winner', userId] }, 1, 0] } }
          }
        }
      ])
    ]);

    const quiz = quizStats[0] || { totalQuizzes: 0, avgScore: 0, bestScore: 0 };
    const battle = battleStats[0] || { totalBattles: 0, wins: 0 };

    const xpToNextLevel = req.user.level * 500;
    const xpProgress = ((req.user.xp % 500) / 500) * 100;

    res.json({
      stats: {
        totalQuizzes: quiz.totalQuizzes,
        averageScore: Math.round(quiz.avgScore || 0),
        bestScore: quiz.bestScore || 0,
        totalXp: req.user.xp,
        currentLevel: req.user.level,
        xpToNextLevel,
        xpProgress,
        totalBattles: battle.totalBattles,
        battleWins: battle.wins,
        battleLosses: battle.totalBattles - battle.wins,
        currentStreak: req.user.streak.current,
        longestStreak: req.user.streak.longest,
        badges: req.user.badges
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/activity', authenticate, async (req, res, next) => {
  try {
    const recentQuizzes = await QuizSession.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('category difficulty score createdAt');

    const recentBattles = await Battle.find({
      $or: [{ player1: req.user._id }, { player2: req.user._id }],
      status: 'completed'
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('player1', 'username avatar')
      .populate('player2', 'username avatar')
      .select('player1 player2 winner category status');

    res.json({
      recentQuizzes: recentQuizzes.map(q => ({
        id: q._id,
        type: 'quiz',
        category: q.category,
        difficulty: q.difficulty,
        score: q.score,
        date: q.createdAt
      })),
      recentBattles: recentBattles.map(b => ({
        id: b._id,
        type: 'battle',
        category: b.category,
        opponent: b.player1._id.equals(req.user._id) ? b.player2 : b.player1,
        won: b.winner?.equals(req.user._id),
        date: b.createdAt
      }))
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash -email');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

export default router;
