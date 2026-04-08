import express from 'express';
import Question from '../models/Question.js';
import QuizSession from '../models/QuizSession.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const calculateXP = (score, difficulty) => {
  const baseXP = 10;
  const difficultyMultiplier = { easy: 1, medium: 1.5, hard: 2 };
  return Math.round(baseXP * (score / 100) * difficultyMultiplier[difficulty]);
};

const getLevelFromXP = (xp) => {
  if (xp < 100) return 1;
  if (xp < 300) return 2;
  if (xp < 600) return 3;
  if (xp < 1000) return 4;
  return 5 + Math.floor((xp - 1000) / 500);
};

router.post('/start', authenticate, async (req, res, next) => {
  try {
    const { category, difficulty, count = 10 } = req.body;

    const match = { category, difficulty };
    let questions = await Question.aggregate([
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
          correctAnswer: 1,
          type: 1
        }
      }
    ]);

    if (questions.length < parseInt(count)) {
      const more = await Question.aggregate([
        { $match: { category } },
        { $sample: { size: parseInt(count) - questions.length } },
        {
          $project: {
            _id: 1,
            category: 1,
            difficulty: 1,
            topic: 1,
            questionText: 1,
            options: 1,
            correctAnswer: 1,
            type: 1
          }
        }
      ]);
      questions.push(...more);
    }

    const session = new QuizSession({
      userId: req.user._id,
      category,
      difficulty,
      questions: questions.map(q => ({
        questionId: q._id,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: null
      })),
      totalQuestions: questions.length,
      startedAt: new Date()
    });

    await session.save();

    res.json({
      sessionId: session._id,
      questions: questions.map(q => ({
        id: q._id,
        _id: q._id,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        type: q.type
      })),
      totalQuestions: questions.length,
      category,
      difficulty
    });
  } catch (err) {
    next(err);
  }
});

router.post('/submit', authenticate, async (req, res, next) => {
  try {
    const { sessionId, answers } = req.body;

    const session = await QuizSession.findById(sessionId);
    if (!session || !session.userId.equals(req.user._id)) {
      return res.status(404).json({ message: 'Quiz session not found' });
    }

    const questions = await Question.find({ _id: { $in: session.questions.map(q => q.questionId) } });
    const questionMap = new Map(questions.map(q => [q._id.toString(), q]));

    let correctAnswers = 0;
    let wrongAnswers = 0;
    let skippedAnswers = 0;

    const processedAnswers = session.questions.map((q, index) => {
      const userAnswer = answers[index]?.answer;
      const question = questionMap.get(q.questionId.toString());
      
      let isCorrect = false;
      if (userAnswer === undefined || userAnswer === null || userAnswer === '') {
        skippedAnswers++;
      } else if (question && userAnswer === question.correctAnswer) {
        correctAnswers++;
        isCorrect = true;
      } else {
        wrongAnswers++;
      }

      return {
        ...q,
        questionText: question?.questionText,
        options: question?.options,
        correctAnswer: question?.correctAnswer,
        userAnswer,
        isCorrect,
        timeSpent: answers[index]?.timeSpent || 0
      };
    });

    session.questions = processedAnswers;
    const score = Math.round((correctAnswers / session.totalQuestions) * 100);
    const xpEarned = calculateXP(score, session.difficulty);
    const passed = score >= 70;

    session.score = score;
    session.correctAnswers = correctAnswers;
    session.wrongAnswers = wrongAnswers;
    session.skippedAnswers = skippedAnswers;
    session.xpEarned = xpEarned;
    session.passed = passed;
    session.completedAt = new Date();
    session.timeTaken = Math.round((session.completedAt - session.startedAt) / 1000);

    await session.save();

    const user = await User.findById(req.user._id);
    user.xp += xpEarned;
    user.level = getLevelFromXP(user.xp);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (user.streak.lastActive) {
      const lastActive = new Date(user.streak.lastActive);
      lastActive.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        user.streak.current += 1;
      } else if (diffDays > 1) {
        user.streak.current = 1;
      }
    } else {
      user.streak.current = 1;
    }
    
    if (user.streak.current > user.streak.longest) {
      user.streak.longest = user.streak.current;
    }
    user.streak.lastActive = new Date();

    if (passed && !user.badges.includes('first_quiz')) {
      user.badges.push('first_quiz');
    }
    if (user.xp >= 100 && !user.badges.includes('xp_100')) {
      user.badges.push('xp_100');
    }

    await user.save();

    res.json({
      sessionId: session._id,
      score,
      correctAnswers,
      wrongAnswers,
      skippedAnswers,
      xpEarned,
      passed,
      timeTaken: session.timeTaken,
      level: user.level,
      totalXp: user.xp,
      questions: processedAnswers.map(q => ({
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        userAnswer: q.userAnswer,
        isCorrect: q.isCorrect
      }))
    });
  } catch (err) {
    next(err);
  }
});

router.get('/history', authenticate, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category, difficulty } = req.query;
    const query = { userId: req.user._id };
    
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    const [sessions, total] = await Promise.all([
      QuizSession.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit))
        .select('-questions'),
      QuizSession.countDocuments(query)
    ]);

    res.json({
      sessions,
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
    const session = await QuizSession.findById(req.params.id);
    if (!session || !session.userId.equals(req.user._id)) {
      return res.status(404).json({ message: 'Quiz session not found' });
    }
    res.json({ session });
  } catch (err) {
    next(err);
  }
});

export default router;
