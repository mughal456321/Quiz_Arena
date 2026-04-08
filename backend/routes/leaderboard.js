import express from 'express';
import User from '../models/User.js';
import QuizSession from '../models/QuizSession.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/global', optionalAuth, async (req, res, next) => {
  try {
    const topUsers = await User.find({ role: 'user' })
      .sort({ xp: -1 })
      .limit(10)
      .select('username avatar xp level badges')
      .lean();

    const leaderboard = topUsers.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      username: user.username,
      avatar: user.avatar,
      xp: user.xp,
      level: user.level,
      badges: user.badges
    }));

    let userRank = null;
    if (req.user) {
      const userPosition = await User.countDocuments({
        role: 'user',
        xp: { $gt: req.user.xp }
      });
      
      userRank = {
        rank: userPosition + 1,
        userId: req.user._id,
        username: req.user.username,
        avatar: req.user.avatar,
        xp: req.user.xp,
        level: req.user.level,
        isCurrentUser: true
      };
    }

    res.json({ leaderboard, userRank });
  } catch (err) {
    next(err);
  }
});

router.get('/weekly', optionalAuth, async (req, res, next) => {
  try {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyStats = await QuizSession.aggregate([
      { $match: { createdAt: { $gte: weekAgo } } },
      {
        $group: {
          _id: '$userId',
          weeklyXp: { $sum: '$xpEarned' }
        }
      },
      { $sort: { weeklyXp: -1 } },
      { $limit: 10 }
    ]);

    const userIds = weeklyStats.map(s => s._id);
    const users = await User.find({ _id: { $in: userIds } })
      .select('username avatar level')
      .lean();

    const userMap = new Map(users.map(u => [u._id.toString(), u]));

    const leaderboard = weeklyStats.map((stat, index) => {
      const user = userMap.get(stat._id.toString());
      return {
        rank: index + 1,
        userId: stat._id,
        username: user?.username || 'Unknown',
        avatar: user?.avatar || '',
        xp: stat.weeklyXp,
        level: user?.level || 1
      };
    });

    let userRank = null;
    if (req.user) {
      const userWeeklyXp = await QuizSession.aggregate([
        { $match: { userId: req.user._id, createdAt: { $gte: weekAgo } } },
        { $group: { _id: null, total: { $sum: '$xpEarned' } } }
      ]);

      const weeklyXp = userWeeklyXp[0]?.total || 0;
      
      const userPosition = await QuizSession.aggregate([
        { $match: { createdAt: { $gte: weekAgo } } },
        { $group: { _id: '$userId', xp: { $sum: '$xpEarned' } } },
        { $match: { xp: { $gt: weeklyXp } } },
        { $count: 'count' }
      ]);

      userRank = {
        rank: (userPosition[0]?.count || 0) + 1,
        userId: req.user._id,
        username: req.user.username,
        avatar: req.user.avatar,
        xp: weeklyXp,
        level: req.user.level,
        isCurrentUser: true
      };
    }

    res.json({ leaderboard, userRank });
  } catch (err) {
    next(err);
  }
});

router.get('/category/:category', optionalAuth, async (req, res, next) => {
  try {
    const { category } = req.params;

    const categoryStats = await QuizSession.aggregate([
      { $match: { category } },
      {
        $group: {
          _id: '$userId',
          totalXp: { $sum: '$xpEarned' },
          avgScore: { $avg: '$score' },
          quizzes: { $sum: 1 }
        }
      },
      { $sort: { totalXp: -1 } },
      { $limit: 10 }
    ]);

    const userIds = categoryStats.map(s => s._id);
    const users = await User.find({ _id: { $in: userIds } })
      .select('username avatar level')
      .lean();

    const userMap = new Map(users.map(u => [u._id.toString(), u]));

    const leaderboard = categoryStats.map((stat, index) => {
      const user = userMap.get(stat._id.toString());
      return {
        rank: index + 1,
        userId: stat._id,
        username: user?.username || 'Unknown',
        avatar: user?.avatar || '',
        xp: stat.totalXp,
        avgScore: Math.round(stat.avgScore),
        quizzes: stat.quizzes,
        level: user?.level || 1
      };
    });

    res.json({ leaderboard, category });
  } catch (err) {
    next(err);
  }
});

router.get('/battle', optionalAuth, async (req, res, next) => {
  try {
    const topUsers = await User.find({ role: 'user' })
      .sort({ eloRating: -1 })
      .limit(10)
      .select('username avatar eloRating battleStats')
      .lean();

    const leaderboard = topUsers.map((user, index) => {
      const winRate = user.battleStats.wins + user.battleStats.losses > 0
        ? Math.round((user.battleStats.wins / (user.battleStats.wins + user.battleStats.losses)) * 100)
        : 0;
      
      return {
        rank: index + 1,
        userId: user._id,
        username: user.username,
        avatar: user.avatar,
        elo: user.eloRating,
        wins: user.battleStats.wins,
        losses: user.battleStats.losses,
        winRate
      };
    });

    let userRank = null;
    if (req.user) {
      const userPosition = await User.countDocuments({
        role: 'user',
        eloRating: { $gt: req.user.eloRating }
      });

      const winRate = req.user.battleStats.wins + req.user.battleStats.losses > 0
        ? Math.round((req.user.battleStats.wins / (req.user.battleStats.wins + req.user.battleStats.losses)) * 100)
        : 0;

      userRank = {
        rank: userPosition + 1,
        userId: req.user._id,
        username: req.user.username,
        avatar: req.user.avatar,
        elo: req.user.eloRating,
        wins: req.user.battleStats.wins,
        losses: req.user.battleStats.losses,
        winRate,
        isCurrentUser: true
      };
    }

    res.json({ leaderboard, userRank });
  } catch (err) {
    next(err);
  }
});

export default router;
