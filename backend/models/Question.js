import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  category: { 
    type: String, 
    required: true,
    enum: ['Mathematics', 'Science', 'History', 'Geography', 'Computer Science', 'Literature', 'Sports', 'Pop Culture', 'General Knowledge', 'Languages']
  },
  difficulty: { type: String, required: true, enum: ['easy', 'medium', 'hard'] },
  topic: { type: String, required: true },
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: mongoose.Schema.Types.Mixed, required: true },
  explanation: { type: String, default: '' },
  type: { type: String, enum: ['mcq', 'truefalse', 'fillblank'], default: 'mcq' }
}, { timestamps: true });

questionSchema.index({ category: 1, difficulty: 1 });

export default mongoose.model('Question', questionSchema);
