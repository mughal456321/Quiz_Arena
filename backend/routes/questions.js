import express from 'express';
import Question from '../models/Question.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

const categories = [
  { id: 'Mathematics', name: 'Mathematics', icon: '🔢', color: 'blue' },
  { id: 'Science', name: 'Science', icon: '🔬', color: 'green' },
  { id: 'History', name: 'History', icon: '📜', color: 'yellow' },
  { id: 'Geography', name: 'Geography', icon: '🌍', color: 'purple' },
  { id: 'Computer Science', name: 'Computer Science', icon: '💻', color: 'cyan' },
  { id: 'Literature', name: 'Literature', icon: '📚', color: 'rose' },
  { id: 'Sports', name: 'Sports', icon: '⚽', color: 'orange' },
  { id: 'Pop Culture', name: 'Pop Culture', icon: '🎬', color: 'pink' },
  { id: 'General Knowledge', name: 'General Knowledge', icon: '🧠', color: 'indigo' },
  { id: 'Languages', name: 'Languages', icon: '🗣️', color: 'teal' }
];

router.get('/categories', optionalAuth, async (req, res) => {
  try {
    const categoryStats = await Question.aggregate([
      {
        $group: {
          _id: '$category',
          easy: { $sum: { $cond: [{ $eq: ['$difficulty', 'easy'] }, 1, 0] } },
          medium: { $sum: { $cond: [{ $eq: ['$difficulty', 'medium'] }, 1, 0] } },
          hard: { $sum: { $cond: [{ $eq: ['$difficulty', 'hard'] }, 1, 0] } },
          total: { $sum: 1 }
        }
      }
    ]);

    const result = categories.map(cat => {
      const stats = categoryStats.find(s => s._id === cat.id) || { easy: 0, medium: 0, hard: 0, total: 0 };
      return {
        ...cat,
        questionCount: stats.total,
        easyCount: stats.easy,
        mediumCount: stats.medium,
        hardCount: stats.hard
      };
    });

    res.json({ categories: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/random', authenticate, async (req, res, next) => {
  try {
    const { category, difficulty, count = 10 } = req.query;

    const match = {};
    if (category) match.category = category;
    if (difficulty) match.difficulty = difficulty;

    const questions = await Question.aggregate([
      { $match: match },
      { $sample: { size: parseInt(count) } },
      {
        $project: {
          _id: 1,
          category: 1,
          difficulty: 1,
          topic: 1,
          questionText: 1,
          options: 1,
          type: 1
        }
      }
    ]);

    if (questions.length < parseInt(count)) {
      const moreQuestions = await Question.aggregate([
        { $match: { category: match.category || { $exists: true } } },
        { $sample: { size: parseInt(count) - questions.length } },
        {
          $project: {
            _id: 1,
            category: 1,
            difficulty: 1,
            topic: 1,
            questionText: 1,
            options: 1,
            type: 1
          }
        }
      ]);
      questions.push(...moreQuestions);
    }

    res.json({ questions });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    res.json({ question });
  } catch (err) {
    next(err);
  }
});

export default router;
