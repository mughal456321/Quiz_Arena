import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const questionSchema = new mongoose.Schema({
  category: String,
  difficulty: String,
  topic: String,
  questionText: String,
  options: [String],
  correctAnswer: String,
  explanation: String,
  type: String
});

const Question = mongoose.model('Question', questionSchema);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Delete all questions
    await Question.deleteMany({});
    console.log('Cleared all existing questions');
    
    // Reseed with new questions
    const questions = [
  // Mathematics
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 15 + 27?', options: ['40', '42', '44', '45'], correctAnswer: '42', explanation: '15 + 27 = 42', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 8 × 7?', options: ['54', '56', '58', '64'], correctAnswer: '56', explanation: '8 × 7 = 56', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 100 - 37?', options: ['63', '64', '65', '66'], correctAnswer: '63', explanation: '100 - 37 = 63', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 144 ÷ 12?', options: ['10', '11', '12', '13'], correctAnswer: '12', explanation: '144 ÷ 12 = 12', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is the square of 9?', options: ['72', '81', '90', '99'], correctAnswer: '81', explanation: '9² = 81', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Solve for x: 2x + 5 = 15', options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'], correctAnswer: 'x = 5', explanation: '2x = 10, so x = 5', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is the value of 3³?', options: ['6', '9', '27', '81'], correctAnswer: '27', explanation: '3³ = 3 × 3 × 3 = 27', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Simplify: 2(x + 3) - x', options: ['x + 6', '2x + 3', '3x + 6', 'x + 3'], correctAnswer: 'x + 6', explanation: '2x + 6 - x = x + 6', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the perimeter of a rectangle with length 8 and width 5?', options: ['13', '26', '40', '24'], correctAnswer: '26', explanation: 'Perimeter = 2(8+5) = 26', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the area of a triangle with base 10 and height 6?', options: ['30', '60', '16', '20'], correctAnswer: '30', explanation: 'Area = ½ × 10 × 6 = 30', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is the derivative of x³?', options: ['x²', '2x²', '3x²', '3x'], correctAnswer: '3x²', explanation: 'd/dx(x³) = 3x²', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is ∫2x dx?', options: ['x² + C', '2x² + C', 'x + C', '2 + C'], correctAnswer: 'x² + C', explanation: 'The integral of 2x is x² + C', type: 'mcq' },
];
    
    await Question.insertMany(questions);
    console.log(`Inserted ${questions.length} questions`);
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
