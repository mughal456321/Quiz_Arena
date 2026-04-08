import mongoose from 'mongoose';

const battleSchema = new mongoose.Schema({
  player1: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  player2: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  player1Answers: [{
    questionId: mongoose.Schema.Types.ObjectId,
    answer: mongoose.Schema.Types.Mixed,
    isCorrect: Boolean,
    timeSpent: Number
  }],
  player2Answers: [{
    questionId: mongoose.Schema.Types.ObjectId,
    answer: mongoose.Schema.Types.Mixed,
    isCorrect: Boolean,
    timeSpent: Number
  }],
  player1Score: { type: Number, default: 0 },
  player2Score: { type: Number, default: 0 },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['waiting', 'ready', 'active', 'completed'], default: 'waiting' },
  inviteCode: { type: String, unique: true },
  startedAt: { type: Date },
  completedAt: { type: Date }
}, { timestamps: true });

battleSchema.index({ player1: 1, player2: 1 });
battleSchema.index({ status: 1 });

export default mongoose.model('Battle', battleSchema);
