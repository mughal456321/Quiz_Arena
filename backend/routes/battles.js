import express from 'express';
import crypto from 'crypto';
import Question from '../models/Question.js';
import Battle from '../models/Battle.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const generateInviteCode = () => crypto.randomBytes(4).toString('hex').toUpperCase();

const calculateELO = (winnerElo, loserElo) => {
  const K = 32;
  const expectedWinner = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  const expectedLoser = 1 / (1 + Math.pow(10, (winnerElo - loserElo) / 400));
  return {
    winnerGain: Math.round(K * (1 - expectedWinner)),
    loserLose: Math.round(K * (0 - expectedLoser))
  };
};

router.post('/create', authenticate, async (req, res, next) => {
  try {
    const { category, difficulty } = req.body;

    const questions = await Question.aggregate([
      { $match: { category, difficulty } },
      { $sample: { size: 10 } },
      { $project: { _id: 1 } }
    ]);

    const battle = new Battle({
      player1: req.user._id,
      category,
      difficulty,
      questions: questions.map(q => q._id),
      status: 'waiting',
      inviteCode: generateInviteCode()
    });

    await battle.save();
    await battle.populate('player1', 'username avatar eloRating');

    res.json({
      battleId: battle._id,
      inviteCode: battle.inviteCode,
      category,
      difficulty,
      player1: battle.player1
    });
  } catch (err) {
    next(err);
  }
});

router.post('/join', authenticate, async (req, res, next) => {
  try {
    const { inviteCode } = req.body;

    const battle = await Battle.findOne({ inviteCode: inviteCode.toUpperCase(), status: 'waiting' })
      .populate('player1', 'username avatar eloRating');

    if (!battle) {
      return res.status(404).json({ message: 'Battle not found or already started' });
    }

    if (battle.player1._id.equals(req.user._id)) {
      return res.status(400).json({ message: 'Cannot join your own battle' });
    }

    battle.player2 = req.user._id;
    battle.status = 'ready';
    await battle.save();
    await battle.populate('player2', 'username avatar eloRating');

    res.json({
      battleId: battle._id,
      category: battle.category,
      difficulty: battle.difficulty,
      player1: battle.player1,
      player2: battle.player2
    });
  } catch (err) {
    next(err);
  }
});

router.post('/matchmake', authenticate, async (req, res, next) => {
  try {
    const userElo = req.user.eloRating;
    
    const battle = await Battle.findOne({
      status: 'waiting',
      player1: { $ne: req.user._id },
      player2: null
    }).populate('player1', 'username avatar eloRating');

    if (battle && Math.abs(battle.player1.eloRating - userElo) <= 200) {
      battle.player2 = req.user._id;
      battle.status = 'ready';
      await battle.save();
      await battle.populate('player2', 'username avatar eloRating');

      return res.json({
        battleId: battle._id,
        category: battle.category,
        difficulty: battle.difficulty,
        player1: battle.player1,
        player2: battle.player2
      });
    }

    const newBattle = new Battle({
      player1: req.user._id,
      category: req.body.category || 'General Knowledge',
      difficulty: req.body.difficulty || 'medium',
      status: 'waiting',
      inviteCode: generateInviteCode()
    });
    await newBattle.save();

    res.json({
      searching: true,
      message: 'Searching for opponent...'
    });
  } catch (err) {
    next(err);
  }
});

router.get('/history', authenticate, async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const [battles, total] = await Promise.all([
      Battle.find({
        $or: [{ player1: req.user._id }, { player2: req.user._id }],
        status: 'completed'
      })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit))
        .populate('player1', 'username avatar')
        .populate('player2', 'username avatar')
        .populate('winner', 'username'),
      Battle.countDocuments({
        $or: [{ player1: req.user._id }, { player2: req.user._id }],
        status: 'completed'
      })
    ]);

    res.json({
      battles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const battle = await Battle.findById(req.params.id)
      .populate('player1', 'username avatar eloRating')
      .populate('player2', 'username avatar eloRating')
      .populate('winner', 'username');

    if (!battle) {
      return res.status(404).json({ message: 'Battle not found' });
    }

    if (!battle.player1._id.equals(req.user._id) && !battle.player2?._id.equals(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ battle });
  } catch (err) {
    next(err);
  }
});

export default router;
