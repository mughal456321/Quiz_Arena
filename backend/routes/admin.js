import express from 'express';
import Joi from 'joi';
import User from '../models/User.js';
import Question from '../models/Question.js';
import QuizSession from '../models/QuizSession.js';
import Battle from '../models/Battle.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

const questionSchema = Joi.object({
  category: Joi.string().valid('Mathematics', 'Science', 'History', 'Geography', 'Computer Science', 'Literature', 'Sports', 'Pop Culture', 'General Knowledge', 'Languages').required(),
  difficulty: Joi.string().valid('easy', 'medium', 'hard').required(),
  topic: Joi.string().required(),
  questionText: Joi.string().required(),
  options: Joi.array().items(Joi.string()).length(4).required(),
  correctAnswer: Joi.string().required(),
  explanation: Joi.string().allow(''),
  type: Joi.string().valid('mcq', 'truefalse', 'fillblank').default('mcq')
});

router.get('/stats', async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalUsers,
      totalQuestions,
      todayQuizzes,
      todayBattles,
      popularCategory
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Question.countDocuments(),
      QuizSession.countDocuments({ createdAt: { $gte: today } }),
      Battle.countDocuments({ createdAt: { $gte: today }, status: 'completed' }),
      QuizSession.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
      ])
    ]);

    res.json({
      stats: {
        totalUsers,
        totalQuestions,
        todayQuizzes,
        todayBattles,
        mostPopularCategory: popularCategory[0]?._id || 'N/A'
      }
    });
  } catch (err) {
    next(err);
  }
});

router.post('/questions', async (req, res, next) => {
  try {
    const { error, value } = questionSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const question = new Question(value);
    await question.save();

    res.status(201).json({ question });
  } catch (err) {
    next(err);
  }
});

router.put('/questions/:id', async (req, res, next) => {
  try {
    const { error, value } = questionSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const question = await Question.findByIdAndUpdate(
      req.params.id,
      value,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ question });
  } catch (err) {
    next(err);
  }
});

router.delete('/questions/:id', async (req, res, next) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ message: 'Question deleted' });
  } catch (err) {
    next(err);
  }
});

router.get('/questions', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category, difficulty, search } = req.query;
    
    const query = {};
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (search) {
      query.$or = [
        { questionText: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } }
      ];
    }

    const [questions, total] = await Promise.all([
      Question.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit)),
      Question.countDocuments(query)
    ]);

    res.json({
      questions,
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

router.get('/users', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    
    const query = {};
    if (role) query.role = role;
    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-passwordHash')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit)),
      User.countDocuments(query)
    ]);

    res.json({
      users,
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

router.put('/users/:id', async (req, res, next) => {
  try {
    const { role, xp, eloRating, banned } = req.body;

    const update = {};
    if (role) update.role = role;
    if (xp !== undefined) update.xp = xp;
    if (eloRating !== undefined) update.eloRating = eloRating;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true }
    ).select('-passwordHash');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (err) {
    next(err);
  }
});

export default router;
