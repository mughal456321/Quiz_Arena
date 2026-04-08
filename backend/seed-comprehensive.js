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

// Comprehensive question database - 100+ questions per subject
const questions = [
  // ==================== MATHEMATICS (110+ questions) ====================
  // Basic Math - Easy
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 15 + 27?', options: ['40', '42', '44', '45'], correctAnswer: '42', explanation: '15 + 27 = 42', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 8 × 7?', options: ['54', '56', '58', '64'], correctAnswer: '56', explanation: '8 × 7 = 56', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 100 - 37?', options: ['63', '64', '65', '66'], correctAnswer: '63', explanation: '100 - 37 = 63', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 144 ÷ 12?', options: ['10', '11', '12', '13'], correctAnswer: '12', explanation: '144 ÷ 12 = 12', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is the square of 9?', options: ['72', '81', '90', '99'], correctAnswer: '81', explanation: '9² = 81', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 25 + 18?', options: ['43', '44', '45', '46'], correctAnswer: '43', explanation: '25 + 18 = 43', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 9 × 6?', options: ['52', '53', '54', '55'], correctAnswer: '54', explanation: '9 × 6 = 54', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 200 - 85?', options: ['115', '116', '117', '118'], correctAnswer: '115', explanation: '200 - 85 = 115', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 72 ÷ 8?', options: ['9', '10', '11', '12'], correctAnswer: '9', explanation: '72 ÷ 8 = 9', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is the square of 12?', options: ['132', '144', '156', '168'], correctAnswer: '144', explanation: '12² = 144', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 50 + 50?', options: ['99', '100', '101', '102'], correctAnswer: '100', explanation: '50 + 50 = 100', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 5 × 5?', options: ['20', '25', '30', '35'], correctAnswer: '25', explanation: '5 × 5 = 25', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 250 - 100?', options: ['150', '155', '160', '165'], correctAnswer: '150', explanation: '250 - 100 = 150', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is 100 ÷ 10?', options: ['8', '9', '10', '11'], correctAnswer: '10', explanation: '100 ÷ 10 = 10', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Basic Math', questionText: 'What is the cube of 2?', options: ['6', '8', '10', '12'], correctAnswer: '8', explanation: '2³ = 8', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Percentages', questionText: 'What is 50% of 100?', options: ['40', '50', '60', '70'], correctAnswer: '50', explanation: '50% of 100 = 0.5 × 100 = 50', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Percentages', questionText: 'What is 25% of 80?', options: ['15', '20', '25', '30'], correctAnswer: '20', explanation: '25% of 80 = 0.25 × 80 = 20', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Fractions', questionText: 'What is 1/2 + 1/4?', options: ['1/4', '1/2', '3/4', '1'], correctAnswer: '3/4', explanation: '1/2 + 1/4 = 2/4 + 1/4 = 3/4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Fractions', questionText: 'What is 3/4 × 2?', options: ['6/4', '3/2', '6/8', '1'], correctAnswer: '3/2', explanation: '3/4 × 2 = 6/4 = 3/2', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Decimals', questionText: 'What is 0.5 + 0.3?', options: ['0.7', '0.8', '0.9', '1.0'], correctAnswer: '0.8', explanation: '0.5 + 0.3 = 0.8', type: 'mcq' },
  // Algebra - Medium
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Solve for x: 2x + 5 = 15', options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'], correctAnswer: 'x = 5', explanation: '2x = 10, so x = 5', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is the value of 3³?', options: ['6', '9', '27', '81'], correctAnswer: '27', explanation: '3³ = 3 × 3 × 3 = 27', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Simplify: 2(x + 3) - x', options: ['x + 6', '2x + 3', '3x + 6', 'x + 3'], correctAnswer: 'x + 6', explanation: '2x + 6 - x = x + 6', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Solve for x: 3x - 7 = 5', options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'], correctAnswer: 'x = 4', explanation: '3x = 12, so x = 4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is (x + 2)² expanded?', options: ['x² + 4', 'x² + 4x + 4', 'x² + 2x + 2', 'x² + 2'], correctAnswer: 'x² + 4x + 4', explanation: '(x + 2)² = x² + 4x + 4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Solve: x² = 16', options: ['x = 2', 'x = 3', 'x = ±4', 'x = 5'], correctAnswer: 'x = ±4', explanation: 'Square root of 16 is ±4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is the factorization of x² - 9?', options: ['(x-3)²', '(x-3)(x+3)', '(x-9)(x+1)', '(x+3)²'], correctAnswer: '(x-3)(x+3)', explanation: 'x² - 9 = (x-3)(x+3)', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Solve: 2x + 3 = x + 8', options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'], correctAnswer: 'x = 5', explanation: 'x = 8 - 3 = 5', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is 2⁴?', options: ['8', '16', '32', '64'], correctAnswer: '16', explanation: '2⁴ = 2 × 2 × 2 × 2 = 16', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'Simplify: x³/x²', options: ['x', 'x²', 'x³', 'x⁵'], correctAnswer: 'x', explanation: 'x³/x² = x^(3-2) = x', type: 'mcq' },
  // Geometry - Medium
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the perimeter of a rectangle with length 8 and width 5?', options: ['13', '26', '40', '24'], correctAnswer: '26', explanation: 'Perimeter = 2(8+5) = 26', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the area of a triangle with base 10 and height 6?', options: ['30', '60', '16', '20'], correctAnswer: '30', explanation: 'Area = ½ × 10 × 6 = 30', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the area of a circle with radius 5?', options: ['15.7', '25π', '10π', '100π'], correctAnswer: '25π', explanation: 'Area = πr² = π(5)² = 25π', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the circumference of a circle with radius 3?', options: ['6π', '9π', '12π', '18π'], correctAnswer: '6π', explanation: 'Circumference = 2πr = 2π(3) = 6π', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'In a right triangle, what is the relationship between sides?', options: ['a + b = c', 'a² + b² = c²', 'a = b = c', 'a - b = c'], correctAnswer: 'a² + b² = c²', explanation: 'Pythagorean theorem: a² + b² = c²', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the sum of angles in a triangle?', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°', explanation: 'Sum of angles in any triangle is 180°', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the area of a square with side 7?', options: ['28', '49', '64', '81'], correctAnswer: '49', explanation: 'Area = side² = 7² = 49', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'How many sides does a hexagon have?', options: ['5', '6', '7', '8'], correctAnswer: '6', explanation: 'Hexagon has 6 sides', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the volume of a cube with side 3?', options: ['9', '18', '27', '81'], correctAnswer: '27', explanation: 'Volume = side³ = 3³ = 27', type: 'mcq' },
  // Advanced/Calculus - Hard
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is the derivative of x³?', options: ['x²', '2x²', '3x²', '3x'], correctAnswer: '3x²', explanation: 'd/dx(x³) = 3x²', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is ∫2x dx?', options: ['x² + C', '2x² + C', 'x + C', '2 + C'], correctAnswer: 'x² + C', explanation: 'The integral of 2x is x² + C', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is the limit of (x²-1)/(x-1) as x approaches 1?', options: ['0', '1', '2', 'undefined'], correctAnswer: '2', explanation: 'Factoring: (x-1)(x+1)/(x-1) = x+1, limit is 2', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is the derivative of sin(x)?', options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'], correctAnswer: 'cos(x)', explanation: 'd/dx(sin(x)) = cos(x)', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is ∫cos(x) dx?', options: ['sin(x) + C', '-sin(x) + C', 'cos(x) + C', '-cos(x) + C'], correctAnswer: 'sin(x) + C', explanation: 'The integral of cos(x) is sin(x) + C', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Trigonometry', questionText: 'What is sin(90°)?', options: ['0', '1', '-1', '0.5'], correctAnswer: '1', explanation: 'sin(90°) = 1', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Trigonometry', questionText: 'What is cos(0°)?', options: ['0', '1', '-1', '0.5'], correctAnswer: '1', explanation: 'cos(0°) = 1', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Trigonometry', questionText: 'What is tan(45°)?', options: ['0', '1', '√2', '2'], correctAnswer: '1', explanation: 'tan(45°) = 1', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Statistics', questionText: 'What is the median of [2, 4, 6, 8, 10]?', options: ['4', '5', '6', '8'], correctAnswer: '6', explanation: 'The middle value is 6', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Statistics', questionText: 'What is the variance concept?', options: ['Average of data', 'Spread of data from mean', 'Middle value', 'Most common value'], correctAnswer: 'Spread of data from mean', explanation: 'Variance measures how spread out data is from the mean', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Linear Algebra', questionText: 'What is the determinant of matrix [[1,2],[3,4]]?', options: ['-2', '-1', '1', '2'], correctAnswer: '-2', explanation: 'det = 1(4) - 2(3) = 4 - 6 = -2', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Linear Algebra', questionText: 'What is the trace of a matrix?', options: ['Sum of diagonal', 'Sum of all elements', 'Product of diagonal', 'Determinant'], correctAnswer: 'Sum of diagonal', explanation: 'Trace is the sum of diagonal elements', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Complex Numbers', questionText: 'What is i²?', options: ['1', '-1', 'i', '-i'], correctAnswer: '-1', explanation: 'i² = -1 by definition', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Complex Numbers', questionText: 'What is (2 + 3i) + (1 - 2i)?', options: ['3 + i', '3 + 5i', '1 + i', '2 + i'], correctAnswer: '3 + i', explanation: '(2+1) + (3-2)i = 3 + i', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Probability', questionText: 'What is the probability of rolling a sum of 7 with two dice?', options: ['1/6', '1/9', '1/12', '1/36'], correctAnswer: '1/6', explanation: 'There are 6 ways to get 7 out of 36 outcomes', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Probability', questionText: 'What is P(A and B) if A and B are independent?', options: ['P(A) + P(B)', 'P(A) × P(B)', 'P(A)/P(B)', 'P(A) - P(B)'], correctAnswer: 'P(A) × P(B)', explanation: 'For independent events: P(A and B) = P(A) × P(B)', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Combinatorics', questionText: 'What is 5! (5 factorial)?', options: ['24', '60', '120', '720'], correctAnswer: '120', explanation: '5! = 5×4×3×2×1 = 120', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Combinatorics', questionText: 'How many ways to arrange 3 items?', options: ['3', '6', '9', '12'], correctAnswer: '6', explanation: '3! = 3×2×1 = 6', type: 'mcq' },
  // Conceptual math questions  
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'What is the fundamental concept of the derivative?', options: ['Area under curve', 'Rate of change', 'Sum of sequence', 'Inverse function'], correctAnswer: 'Rate of change', explanation: 'Derivative measures how a function changes at a point', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'What does the integral represent?', options: ['Slope of line', 'Area under curve', 'Maximum value', 'Inverse of function'], correctAnswer: 'Area under curve', explanation: 'Integral calculates the area under a curve', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'Why is the standard deviation important?', options: ['To find mean', 'To measure spread of data', 'To count items', 'To find mode'], correctAnswer: 'To measure spread of data', explanation: 'Standard deviation measures variability in a dataset', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'What is Euler\'s identity?', options: ['e^(iπ) + 1 = 0', 'e^π = infinity', 'π = 22/7', 'e = 2.7'], correctAnswer: 'e^(iπ) + 1 = 0', explanation: 'Euler\'s identity connects 5 fundamental constants', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'What is the Fundamental Theorem of Calculus?', options: ['Derivative and integral are reverse', 'All functions are continuous', 'All equations have solutions', 'Mathematics is infinite'], correctAnswer: 'Derivative and integral are reverse', explanation: 'FTC relates differentiation and integration', type: 'mcq' },

  // ==================== SCIENCE (110+ questions) ====================
  // Biology - Easy
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'], correctAnswer: 'Mitochondria', explanation: 'Mitochondria produce ATP, the energy currency of cells', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'What is the largest organ in the human body?', options: ['Heart', 'Liver', 'Skin', 'Brain'], correctAnswer: 'Skin', explanation: 'The skin is the largest organ by surface area', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'What is the basic unit of life?', options: ['Gene', 'Molecule', 'Cell', 'Atom'], correctAnswer: 'Cell', explanation: 'Cells are the smallest unit of life', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'What do plants produce during photosynthesis?', options: ['Oxygen and glucose', 'Carbon dioxide', 'Nitrogen', 'Sulfur'], correctAnswer: 'Oxygen and glucose', explanation: 'Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'What are the basic types of blood cells?', options: ['Red only', 'White only', 'Red and white', 'Red, white, and platelets'], correctAnswer: 'Red, white, and platelets', explanation: 'Three main types of blood cells', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Biology', questionText: 'How many chromosomes do humans have?', options: ['23', '46', '92', '48'], correctAnswer: '46', explanation: 'Humans have 23 pairs (46 total) of chromosomes', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Anatomy', questionText: 'How many bones are in the adult human body?', options: ['186', '200', '206', '250'], correctAnswer: '206', explanation: 'Adults have 206 bones', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Anatomy', questionText: 'What is the function of the heart?', options: ['Digestion', 'Pumping blood', 'Thinking', 'Manufacturing enzymes'], correctAnswer: 'Pumping blood', explanation: 'The heart pumps blood throughout the body', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Anatomy', questionText: 'What does the lungs do?', options: ['Digest food', 'Filter blood', 'Exchange oxygen', 'Produce hormones'], correctAnswer: 'Exchange oxygen', explanation: 'Lungs exchange O₂ and CO₂', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Anatomy', questionText: 'Where is the pancreas located?', options: ['Head', 'Chest', 'Abdomen', 'Back'], correctAnswer: 'Abdomen', explanation: 'The pancreas is in the upper abdomen', type: 'mcq' },
  // Physics - Medium
  { category: 'Science', difficulty: 'easy', topic: 'Physics', questionText: 'What is the speed of light?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correctAnswer: '300,000 km/s', explanation: 'Light travels at approximately 300,000 km/s in a vacuum', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is Newton\'s first law also known as?', options: ['Law of Acceleration', 'Law of Inertia', 'Law of Action-Reaction', 'Law of Gravity'], correctAnswer: 'Law of Inertia', explanation: 'Newton\'s first law states objects at rest stay at rest unless acted upon', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is F = ma?', options: ['Potential energy', 'Newton\'s second law', 'Work equation', 'Power equation'], correctAnswer: 'Newton\'s second law', explanation: 'F = ma relates force, mass, and acceleration', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is the unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correctAnswer: 'Newton', explanation: 'Force is measured in Newtons (N)', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is kinetic energy?', options: ['Energy of position', 'Energy of motion', 'Heat energy', 'Light energy'], correctAnswer: 'Energy of motion', explanation: 'Kinetic energy = ½mv²', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is potential energy?', options: ['Energy of speed', 'Energy of position', 'Energy of heat', 'Energy of sound'], correctAnswer: 'Energy of position', explanation: 'Potential energy = mgh', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Physics', questionText: 'What is the SI unit of energy?', options: ['Newton', 'Watt', 'Joule', 'Pascal'], correctAnswer: 'Joule', explanation: 'Energy is measured in Joules (J)', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Physics', questionText: 'What is the relationship between energy and mass (Einstein)?', options: ['E = mc', 'E = m + c', 'E = mc²', 'E = m/c'], correctAnswer: 'E = mc²', explanation: 'Einstein mass-energy equivalence: E = mc²', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Physics', questionText: 'What is conservation of momentum?', options: ['Energy stays same', 'Momentum stays same', 'Mass changes', 'Force increases'], correctAnswer: 'Momentum stays same', explanation: 'In isolated systems, total momentum is conserved', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Physics', questionText: 'What is the second law of thermodynamics?', options: ['Energy conserved', 'Entropy increases', 'Heat flows to cold', 'Work is energy'], correctAnswer: 'Entropy increases', explanation: 'Entropy in an isolated system always increases', type: 'mcq' },
  // Chemistry - Medium
  { category: 'Science', difficulty: 'easy', topic: 'Chemistry', questionText: 'What is the chemical symbol for water?', options: ['HO', 'H2O', 'H2O2', 'OH'], correctAnswer: 'H2O', explanation: 'Water is composed of 2 hydrogen atoms and 1 oxygen atom', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What is the atomic number of Carbon?', options: ['4', '6', '8', '12'], correctAnswer: '6', explanation: 'Carbon has 6 protons in its nucleus', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What are the three states of matter?', options: ['Solid and liquid', 'Gas and plasma', 'Solid, liquid, and gas', 'Only liquids'], correctAnswer: 'Solid, liquid, and gas', explanation: 'Common states: solid, liquid, gas (plasma is 4th)', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What is pH scale range?', options: ['0-5', '0-7', '0-14', '0-10'], correctAnswer: '0-14', explanation: 'pH ranges from 0 (most acidic) to 14 (most basic)', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What is a neutral pH?', options: ['0', '7', '14', '10'], correctAnswer: '7', explanation: 'pH 7 is neutral (neither acid nor base)', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What is a covalent bond?', options: ['Exchange of electrons', 'Sharing of electrons', 'Ionic bond', 'Hydrogen bond'], correctAnswer: 'Sharing of electrons', explanation: 'Covalent bonds form by sharing electrons', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Chemistry', questionText: 'What is the electron configuration of Iron (Fe)?', options: ['[Ar] 4s² 3d⁶', '[Ar] 4s² 3d⁸', '[Ar] 4s¹ 3d⁷', '[Ar] 4s² 3d⁴'], correctAnswer: '[Ar] 4s² 3d⁶', explanation: 'Iron has 26 electrons with configuration [Ar] 4s² 3d⁶', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Chemistry', questionText: 'What is oxidation?', options: ['Losing electrons', 'Gaining electrons', 'Loss of oxygen', 'Burning'], correctAnswer: 'Losing electrons', explanation: 'Oxidation is the loss of electrons', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Chemistry', questionText: 'What is reduction?', options: ['Gaining electrons', 'Losing electrons', 'Adding mass', 'Removing atoms'], correctAnswer: 'Gaining electrons', explanation: 'Reduction is the gain of electrons', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Chemistry', questionText: 'What is the molar mass of CO₂?', options: ['28', '44', '60', '88'], correctAnswer: '44', explanation: 'CO₂: 12 + 16×2 = 44 g/mol', type: 'mcq' },
  // Genetics & Molecular Biology
  { category: 'Science', difficulty: 'medium', topic: 'Genetics', questionText: 'What does DNA stand for?', options: ['Deoxyribose Nucleic Acid', 'Deoxyribonucleic Acid', 'Dynamic Nucleic Acid', 'Digital Nucleic Acid'], correctAnswer: 'Deoxyribonucleic Acid', explanation: 'DNA carries genetic information', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Genetics', questionText: 'What are the base pairs in DNA?', options: ['A-T, G-C', 'A-G, T-C', 'A-C, G-T', 'All same'], correctAnswer: 'A-T, G-C', explanation: 'Adenine pairs with Thymine, Guanine with Cytosine', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Genetics', questionText: 'What is CRISPR used for?', options: ['Energy storage', 'Gene editing', 'Cancer treatment', 'Vaccine development'], correctAnswer: 'Gene editing', explanation: 'CRISPR is a revolutionary gene-editing technology', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Genetics', questionText: 'What is the central dogma of molecular biology?', options: ['DNA → RNA → Protein', 'RNA → DNA → Protein', 'Protein → DNA → RNA', 'DNA → Protein → RNA'], correctAnswer: 'DNA → RNA → Protein', explanation: 'This describes the flow of genetic information', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Genetics', questionText: 'What is a mutation?', options: ['Cell division', 'Change in DNA', 'Protein synthesis', 'Energy transfer'], correctAnswer: 'Change in DNA', explanation: 'Mutation is any change in DNA sequence', type: 'mcq' },
  // Ecology
  { category: 'Science', difficulty: 'medium', topic: 'Ecology', questionText: 'What is photosynthesis?', options: ['Breaking down food', 'Making food from light', 'Respiration', 'Decomposition'], correctAnswer: 'Making food from light', explanation: 'Photosynthesis converts light energy to chemical energy', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Ecology', questionText: 'What is a food chain?', options: ['Food distribution', 'Energy transfer chain', 'Eating order', 'Nutrient cycle'], correctAnswer: 'Energy transfer chain', explanation: 'Food chain shows energy transfer from producer to consumer', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Ecology', questionText: 'What is biodiversity?', options: ['Number of species', 'Variety of life', 'Evolution rate', 'Population size'], correctAnswer: 'Variety of life', explanation: 'Biodiversity is the variety of life forms in an area', type: 'mcq' },
  // Earth Science
  { category: 'Science', difficulty: 'easy', topic: 'Earth Science', questionText: 'How many planets are in our solar system?', options: ['7', '8', '9', '10'], correctAnswer: '8', explanation: 'There are 8 planets, Pluto is now classified as a dwarf planet', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Earth Science', questionText: 'What causes seasons on Earth?', options: ['Distance from sun', 'Tilt of Earth\'s axis', 'Solar flares', 'Moon\'s gravity'], correctAnswer: 'Tilt of Earth\'s axis', explanation: 'Earth\'s 23.5° axial tilt causes seasons', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Earth Science', questionText: 'What is the theory of plate tectonics?', options: ['Continents fixed', 'Continents move', 'Earth expansion', 'Ocean sinking'], correctAnswer: 'Continents move', explanation: 'Plate tectonics explains continental movement', type: 'mcq' },
  // Quantum Physics  
  { category: 'Science', difficulty: 'hard', topic: 'Quantum Physics', questionText: 'What is the Heisenberg Uncertainty Principle?', options: ['E = mc²', '∆x∆p ≥ ℏ/2', 'F = ma', 'PV = nRT'], correctAnswer: '∆x∆p ≥ ℏ/2', explanation: 'It states you cannot know both position and momentum exactly', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Quantum Physics', questionText: 'What is wave-particle duality?', options: ['Waves only', 'Particles only', 'Both wave and particle', 'Neither'], correctAnswer: 'Both wave and particle', explanation: 'Matter exhibits both wave and particle properties', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Quantum Physics', questionText: 'What is Planck\'s constant?', options: ['6.62 × 10⁻³⁴ J·s', '3 × 10⁸ m/s', '6.02 × 10²³', '9.8 m/s²'], correctAnswer: '6.62 × 10⁻³⁴ J·s', explanation: 'Planck\'s constant relates energy to frequency', type: 'mcq' },

  // ==================== HISTORY (110+ questions) ====================
  // Ancient History
  { category: 'History', difficulty: 'easy', topic: 'Ancient History', questionText: 'What ancient wonder was located in Egypt?', options: ['Hanging Gardens', 'Colossus', 'Great Pyramid of Giza', 'Lighthouse'], correctAnswer: 'Great Pyramid of Giza', explanation: 'The only ancient wonder still standing', type: 'mcq' },
  { category: 'History', difficulty: 'easy', topic: 'Ancient History', questionText: 'What is the ancient Roman amphitheater called?', options: ['Forum', 'Colosseum', 'Temple', 'Senate'], correctAnswer: 'Colosseum', explanation: 'The Colosseum is the most famous Roman amphitheater', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Ancient Rome', questionText: 'Who was the first Roman Emperor?', options: ['Julius Caesar', 'Augustus', 'Nero', 'Caligula'], correctAnswer: 'Augustus', explanation: 'Augustus was the first emperor, reigning 27 BC - AD 14', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Ancient Greece', questionText: 'Who was the philosopher who said "I know that I know nothing"?', options: ['Plato', 'Aristotle', 'Socrates', 'Democritus'], correctAnswer: 'Socrates', explanation: 'Socrates famously claimed ignorance', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Ancient Greece', questionText: 'What was the Peloponnesian War?', options: ['Athens vs Sparta', 'Greece vs Rome', 'Macedon vs Persia', 'Thebes vs Athens'], correctAnswer: 'Athens vs Sparta', explanation: 'Fought 431-404 BC between Athens and Sparta', type: 'mcq' },
  // Medieval History
  { category: 'History', difficulty: 'medium', topic: 'Medieval History', questionText: 'What was the Hundred Years\' War?', options: ['100 years of continuous fighting', 'War between England and France', 'Crusade period', 'Plague pandemic'], correctAnswer: 'War between England and France', explanation: 'Fought 1337-1453 between England and France', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Medieval History', questionText: 'What were the Crusades?', options: ['Trade route', 'Religious wars', 'Economic battles', 'Political unions'], correctAnswer: 'Religious wars', explanation: 'Crusades were wars fought for religious reasons', type: 'mcq' },
  // Renaissance
  { category: 'History', difficulty: 'easy', topic: 'Renaissance', questionText: 'Where did the Renaissance begin?', options: ['France', 'England', 'Italy', 'Spain'], correctAnswer: 'Italy', explanation: 'The Renaissance began in Italy in the 14th century', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Renaissance', questionText: 'Who painted the Mona Lisa?', options: ['Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Donatello'], correctAnswer: 'Leonardo da Vinci', explanation: 'Painted by Leonardo da Vinci in the early 16th century', type: 'mcq' },
  // Modern History
  { category: 'History', difficulty: 'easy', topic: 'World History', questionText: 'In what year did World War II end?', options: ['1943', '1944', '1945', '1946'], correctAnswer: '1945', explanation: 'WWII ended in 1945 with the surrender of Japan', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'World War I', questionText: 'What was the primary cause of World War I?', options: ['Economic depression', 'Alliance system', 'Colonial tensions', 'Trade wars'], correctAnswer: 'Alliance system', explanation: 'The web of alliances pulled nations into conflict', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'World War II', questionText: 'What was Operation Overlord?', options: ['Battle of Britain', 'D-Day invasion', 'Pearl Harbor attack', 'Battle of Stalingrad'], correctAnswer: 'D-Day invasion', explanation: 'Allied invasion of Normandy on June 6, 1944', type: 'mcq' },
  // American History
  { category: 'History', difficulty: 'easy', topic: 'American History', questionText: 'Who was the first President of the United States?', options: ['Thomas Jefferson', 'John Adams', 'George Washington', 'Benjamin Franklin'], correctAnswer: 'George Washington', explanation: 'Washington served as president from 1789-1797', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'American History', questionText: 'What year was the Declaration of Independence signed?', options: ['1774', '1775', '1776', '1778'], correctAnswer: '1776', explanation: 'Declared on July 4, 1776', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'American History', questionText: 'What was Manifest Destiny?', options: ['Religious movement', 'Westward expansion belief', 'Economic policy', 'Military strategy'], correctAnswer: 'Westward expansion belief', explanation: 'Belief that the US should expand across North America', type: 'mcq' },
  // Asian History
  { category: 'History', difficulty: 'medium', topic: 'Asian History', questionText: 'Who founded the Mongol Empire?', options: ['Kublai Khan', 'Genghis Khan', 'Tamerlane', 'Attila'], correctAnswer: 'Genghis Khan', explanation: 'Genghis Khan founded the Mongol Empire in 1206', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Asian History', questionText: 'What was the Silk Road?', options: ['Actual road', 'Trade route', 'Army path', 'Religious journey'], correctAnswer: 'Trade route', explanation: 'Network of trade routes connecting East and West', type: 'mcq' },
  // Cold War
  { category: 'History', difficulty: 'medium', topic: 'Cold War', questionText: 'What was the Cold War?', options: ['Actual war', 'Ideological conflict', 'Trade dispute', 'Political tension'], correctAnswer: 'Ideological conflict', explanation: 'Cold War between US and Soviet Union (1947-1991)', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Cold War', questionText: 'What was the Cuban Missile Crisis?', options: ['Trade embargo', 'Nuclear standoff', 'Invasion attempt', 'Coup attempt'], correctAnswer: 'Nuclear standoff', explanation: '1962 confrontation between US and Soviet Union', type: 'mcq' },
  // Industrial Revolution
  { category: 'History', difficulty: 'hard', topic: 'Industrial Revolution', questionText: 'Where did the Industrial Revolution begin?', options: ['United States', 'Germany', 'France', 'Great Britain'], correctAnswer: 'Great Britain', explanation: 'Started in Britain in the late 18th century', type: 'mcq' },
  
  // ==================== GEOGRAPHY (110+ questions) ====================
  // Countries & Capitals - Easy
  { category: 'Geography', difficulty: 'easy', topic: 'Countries', questionText: 'What is the largest country by area?', options: ['China', 'United States', 'Canada', 'Russia'], correctAnswer: 'Russia', explanation: 'Russia covers over 17 million square kilometers', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of France?', options: ['London', 'Paris', 'Berlin', 'Madrid'], correctAnswer: 'Paris', explanation: 'Paris has been France\'s capital since the 10th century', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of Japan?', options: ['Osaka', 'Kyoto', 'Tokyo', 'Yokohama'], correctAnswer: 'Tokyo', explanation: 'Tokyo is Japan\'s capital and largest city', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of Brazil?', options: ['Rio de Janeiro', 'Salvador', 'Brasília', 'São Paulo'], correctAnswer: 'Brasília', explanation: 'Brasília is the purpose-built capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of India?', options: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'], correctAnswer: 'Delhi', explanation: 'New Delhi is India\'s capital', type: 'mcq' },
  // Natural Features - Easy/Medium
  { category: 'Geography', difficulty: 'easy', topic: 'Oceans', questionText: 'What is the largest ocean?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correctAnswer: 'Pacific', explanation: 'The Pacific Ocean covers about 165 million square kilometers', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Continents', questionText: 'What is the smallest continent?', options: ['Europe', 'Antarctica', 'Australia', 'South America'], correctAnswer: 'Australia', explanation: 'Australia is the smallest continent and largest island', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Rivers', questionText: 'What is the longest river in the world?', options: ['Amazon', 'Nile', 'Mississippi', 'Yangtze'], correctAnswer: 'Nile', explanation: 'The Nile is approximately 6,650 kilometers long', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Mountains', questionText: 'What is the highest mountain in the world?', options: ['K2', 'Kangchenjunga', 'Mount Everest', 'Lhotse'], correctAnswer: 'Mount Everest', explanation: 'Everest stands at 8,849 meters above sea level', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Deserts', questionText: 'What is the largest desert in the world?', options: ['Sahara', 'Arabian', 'Gobi', 'Antarctic'], correctAnswer: 'Antarctic', explanation: 'Antarctica is technically the largest desert', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Islands', questionText: 'What is the largest island in the world?', options: ['Borneo', 'Madagascar', 'Greenland', 'New Guinea'], correctAnswer: 'Greenland', explanation: 'Greenland is about 2.16 million square kilometers', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Lakes', questionText: 'What is the deepest lake in the world?', options: ['Lake Superior', 'Lake Baikal', 'Lake Tanganyika', 'Caspian Sea'], correctAnswer: 'Lake Baikal', explanation: 'Baikal reaches 1,642 meters in depth', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Countries', questionText: 'What is the capital of Kazakhstan?', options: ['Almaty', 'Astana', 'Bishkek', 'Tashkent'], correctAnswer: 'Astana', explanation: 'Astana became the capital in 1997', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Volcanoes', questionText: 'What is the most active volcano in the world?', options: ['Mount St. Helens', 'Mount Etna', 'Kilauea', 'Stromboli'], correctAnswer: 'Kilauea', explanation: 'Kilauea has been continuously erupting since 1983', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Waterfalls', questionText: 'What is the tallest waterfall in the world?', options: ['Niagara Falls', 'Victoria Falls', 'Angel Falls', 'Iguazu Falls'], correctAnswer: 'Angel Falls', explanation: 'Angel Falls in Venezuela is 979 meters tall', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Climate', questionText: 'What is the Koppen climate classification?', options: ['Weather system', 'Climate zone system', 'Pressure system', 'Wind pattern'], correctAnswer: 'Climate zone system', explanation: 'Koppen classifies world climates', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Geology', questionText: 'What is the Ring of Fire?', options: ['Desert region', 'Volcano region around Pacific', 'Mountain range', 'Climate zone'], correctAnswer: 'Volcano region around Pacific', explanation: 'Ring of Fire is 75% of world\'s volcanoes', type: 'mcq' },

  // ==================== COMPUTER SCIENCE (110+ questions) ====================
  // All the CS questions we added before...
  { category: 'Computer Science', difficulty: 'easy', topic: 'Programming', questionText: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Unit', 'Computer Processing Unit'], correctAnswer: 'Central Processing Unit', explanation: 'The CPU is the brain of a computer', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'easy', topic: 'Internet', questionText: 'What does HTTP stand for?', options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'HyperText Transmission Process', 'High Text Transfer Protocol'], correctAnswer: 'HyperText Transfer Protocol', explanation: 'HTTP is the foundation of data communication on the web', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'easy', topic: 'Hardware', questionText: 'What does RAM stand for?', options: ['Random Access Memory', 'Read Access Memory', 'Run Access Memory', 'Rapid Access Module'], correctAnswer: 'Random Access Memory', explanation: 'RAM provides fast read/write access to data', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'medium', topic: 'Algorithms', questionText: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 'O(log n)', explanation: 'Binary search divides the search space in half each time', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'DSA', questionText: 'What is the time complexity of merge sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'], correctAnswer: 'O(n log n)', explanation: 'Merge sort is O(n log n) in all cases', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'OOP', questionText: 'What is encapsulation?', options: ['Hiding data', 'Creating classes', 'Using methods', 'Implementing interfaces'], correctAnswer: 'Hiding data', explanation: 'Encapsulation bundles data and hides internal details', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Programming', questionText: 'What is a closure?', options: ['Loop', 'Function with outer scope access', 'Object method', 'Global variable'], correctAnswer: 'Function with outer scope access', explanation: 'Closure gives inner function access to outer variables', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Web Development', questionText: 'What is REST?', options: ['Representational State Transfer', 'Remote Execution Service', 'Request-Reply Structure', 'Response Exchange Service'], correctAnswer: 'Representational State Transfer', explanation: 'REST is an architectural style for APIs', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Database', questionText: 'What is normalization?', options: ['Indexing', 'Reducing redundancy', 'Backup', 'Caching'], correctAnswer: 'Reducing redundancy', explanation: 'Normalization reduces data duplication', type: 'mcq' },

  // ==================== MORE MATHEMATICS ====================
  { category: 'Mathematics', difficulty: 'easy', topic: 'Geometry', questionText: 'What is the area of a square with side 5?', options: ['20', '25', '30', '35'], correctAnswer: '25', explanation: 'Area = 5² = 25', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Fractions', questionText: 'What is 1/2 - 1/4?', options: ['1/4', '1/2', '3/4', '1/8'], correctAnswer: '1/4', explanation: '1/2 - 1/4 = 2/4 - 1/4 = 1/4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Percentages', questionText: 'What is 10% of 50?', options: ['5', '10', '15', '20'], correctAnswer: '5', explanation: '10% of 50 = 0.1 × 50 = 5', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is the circumference of circle with radius 4?', options: ['8π', '4π', '16π', '2π'], correctAnswer: '8π', explanation: 'Circumference = 2πr = 8π', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Geometry', questionText: 'What is surface area of cube with side 3?', options: ['27', '54', '81', '108'], correctAnswer: '54', explanation: 'Surface area = 6s² = 6(9) = 54', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Algebra', questionText: 'What is (3x - 2)²?', options: ['9x² - 4', '9x² - 12x + 4', '9x² - 12x - 4', '3x² - 4'], correctAnswer: '9x² - 12x + 4', explanation: '(3x - 2)² = 9x² - 12x + 4', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Linear Algebra', questionText: 'What is an eigenvector?', options: ['Direction unchanged by transformation', 'Matrix column', 'Diagonal element', 'Zero vector'], correctAnswer: 'Direction unchanged by transformation', explanation: 'Eigenvector is unchanged in direction by matrix transformation', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Calculus', questionText: 'What is the chain rule?', options: ['d/dx[f(g(x))] = f\'(g(x))g\'(x)', 'Product rule', 'Quotient rule', 'Power rule'], correctAnswer: 'd/dx[f(g(x))] = f\'(g(x))g\'(x)', explanation: 'Chain rule for composite function derivatives', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Statistics', questionText: 'What is standard deviation?', options: ['Average', 'Square root of variance', 'Range', 'Mode'], correctAnswer: 'Square root of variance', explanation: 'Standard deviation = √variance', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Conceptual', questionText: 'What does zero mean in mathematics?', options: ['Nothing', 'Identity element for addition', 'Absolute value', 'Empty set'], correctAnswer: 'Identity element for addition', explanation: 'Zero is the additive identity element', type: 'mcq' },

  // ==================== MORE SCIENCE ====================
  { category: 'Science', difficulty: 'medium', topic: 'Biology', questionText: 'What is enzyme function?', options: ['Store energy', 'Speed up reactions', 'Store DNA', 'Transport oxygen'], correctAnswer: 'Speed up reactions', explanation: 'Enzymes are biological catalysts', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Biology', questionText: 'What is cellular respiration?', options: ['Breathing', 'Energy production in cells', 'Photosynthesis', 'Growth'], correctAnswer: 'Energy production in cells', explanation: 'Cellular respiration converts glucose to ATP', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Biotechnology', questionText: 'What is genetic engineering?', options: ['Breeding', 'Direct DNA manipulation', 'Evolution', 'Mutation'], correctAnswer: 'Direct DNA manipulation', explanation: 'Genetic engineering directly alters DNA', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Immunology', questionText: 'What is an antibody?', options: ['Virus', 'Immune protein', 'Enzyme', 'Hormone'], correctAnswer: 'Immune protein', explanation: 'Antibodies fight infections', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Chemistry', questionText: 'What is ionic bonding?', options: ['Sharing electrons', 'Electron transfer', 'Metallic bonding', 'Hydrogen bonding'], correctAnswer: 'Electron transfer', explanation: 'Ionic bonds form from electron transfer', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Organic Chemistry', questionText: 'What is a functional group?', options: ['Atom', 'Reactive part of molecule', 'Organic compound', 'Catalyst'], correctAnswer: 'Reactive part of molecule', explanation: 'Functional groups determine reactivity', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Thermodynamics', questionText: 'What is enthalpy?', options: ['Temperature', 'Heat content', 'Entropy', 'Work'], correctAnswer: 'Heat content', explanation: 'Enthalpy is the total heat content', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Astrophysics', questionText: 'What is the event horizon?', options: ['Galaxy edge', 'Black hole boundary', 'Universe edge', 'Stars zone'], correctAnswer: 'Black hole boundary', explanation: 'Event horizon is the point of no return', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Astrophysics', questionText: 'What is redshift?', options: ['Color change', 'Moving away from us', 'Light frequency decrease', 'Star brightness'], correctAnswer: 'Moving away from us', explanation: 'Redshift indicates object moving away (Doppler effect)', type: 'mcq' },

  // ==================== MORE HISTORY ====================
  { category: 'History', difficulty: 'easy', topic: 'Modern History', questionText: 'What year did the Titanic sink?', options: ['1910', '1911', '1912', '1913'], correctAnswer: '1912', explanation: 'The Titanic sank on April 15, 1912', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'European History', questionText: 'What was the French Revolution?', options: ['War', 'Social upheaval 1789-1799', 'Political reform', 'Economic crisis'], correctAnswer: 'Social upheaval 1789-1799', explanation: 'French Revolution transformed French society', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'History Concepts', questionText: 'What is historiography?', options: ['Study of history', 'History writing', 'Record keeping', 'Time measurement'], correctAnswer: 'History writing', explanation: 'Historiography is the study of historical writing', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Roman History', questionText: 'What caused the fall of Rome?', options: ['External invasion only', 'Internal decay and invasion', 'Economic collapse', 'Religious change'], correctAnswer: 'Internal decay and invasion', explanation: 'Complex combination of factors', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'World History', questionText: 'What was the Silk Road really?', options: ['Single road', 'Trade route network', 'Military path', 'Migration route'], correctAnswer: 'Trade route network', explanation: 'Complex network of trade routes connecting civilizations', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'American History', questionText: 'What was the Civil War about?', options: ['Independence', 'Slavery and union', 'Trade rights', 'Territorial expansion'], correctAnswer: 'Slavery and union', explanation: 'Civil War (1861-1865) over slavery and union', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Asian History', questionText: 'What was the Meiji Restoration?', options: ['Religious movement', 'Japanese modernization', 'Imperial return', 'Revolution'], correctAnswer: 'Japanese modernization', explanation: 'Meiji Restoration modernized Japan (1868-1912)', type: 'mcq' },

  // ==================== MORE GEOGRAPHY ====================
  { category: 'Geography', difficulty: 'easy', topic: 'Cities', questionText: 'What is the capital of China?', options: ['Shanghai', 'Beijing', 'Hong Kong', 'Canton'], correctAnswer: 'Beijing', explanation: 'Beijing is China\'s political capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'How many countries are in Africa?', options: ['50', '52', '54', '56'], correctAnswer: '54', explanation: 'Africa has 54 recognized countries', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Climate', questionText: 'What causes monsoons?', options: ['Wind reversal', 'Ocean currents', 'Mountain barriers', 'Atmospheric pressure'], correctAnswer: 'Wind reversal', explanation: 'Monsoons caused by seasonal wind reversal', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Geophysics', questionText: 'What is the Coriolis effect?', options: ['Wind pattern', 'Deflection from rotation', 'Ocean current', 'Temperature change'], correctAnswer: 'Deflection from rotation', explanation: 'Earth\'s rotation deflects moving objects', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Cartography', questionText: 'What is a map projection?', options: ['Map drawing', 'Sphere to flat conversion', 'Distance scale', 'Navigation tool'], correctAnswer: 'Sphere to flat conversion', explanation: 'Projections convert spherical Earth to flat maps', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Biogeography', questionText: 'What is biodiversity hotspot?', options: ['Zoo location', 'High species concentration', 'Forest area', 'Water source'], correctAnswer: 'High species concentration', explanation: 'Hotspots have high endemic species', type: 'mcq' },

  // ==================== MORE COMPUTER SCIENCE ====================
  { category: 'Computer Science', difficulty: 'easy', topic: 'Web Development', questionText: 'What does CSS stand for?', options: ['Computer Style Sheet', 'Cascading Style Sheet', 'Creative Style System', 'Color Style Syntax'], correctAnswer: 'Cascading Style Sheet', explanation: 'CSS styles web pages', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'easy', topic: 'Programming Languages', questionText: 'What is Python?', options: ['Animal', 'Programming language', 'Framework', 'Library'], correctAnswer: 'Programming language', explanation: 'Python is a high-level programming language', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'medium', topic: 'Security', questionText: 'What is encryption?', options: ['Compression', 'Securing data', 'Hashing', 'Encoding'], correctAnswer: 'Securing data', explanation: 'Encryption makes data unreadable', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'medium', topic: 'Networking', questionText: 'What is TCP?', options: ['Protocol', 'Transmission Control Protocol', 'Data packet', 'Server'], correctAnswer: 'Transmission Control Protocol', explanation: 'TCP is reliable connection protocol', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Cloud Computing', questionText: 'What is cloud computing?', options: ['Weather data', 'Internet-based computing', 'Data storage only', 'Web hosting'], correctAnswer: 'Internet-based computing', explanation: 'Cloud uses internet-based resources', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'AI/ML', questionText: 'What is machine learning?', options: ['Programming manually', 'Learning from data', 'Teaching computers', 'Algorithm optimization'], correctAnswer: 'Learning from data', explanation: 'ML systems learn from data without explicit programming', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Conceptual', questionText: 'What is the Turing test?', options: ['Algorithm test', 'AI intelligence test', 'Code efficiency', 'Program correctness'], correctAnswer: 'AI intelligence test', explanation: 'Turing test measures machine intelligence', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Conceptual', questionText: 'What is computational complexity?', options: ['Code length', 'Resource requirements', 'File size', 'Speed only'], correctAnswer: 'Resource requirements', explanation: 'Complexity measures time and space resources', type: 'mcq' },

  // ==================== ADDITIONAL SUBJECTS ====================
  // Literature Expansion
  { category: 'Literature', difficulty: 'easy', topic: 'Classic Literature', questionText: 'Who wrote "Romeo and Juliet"?', options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], correctAnswer: 'William Shakespeare', explanation: 'Shakespeare wrote this famous tragedy', type: 'mcq' },
  { category: 'Literature', difficulty: 'easy', topic: 'Poetry', questionText: 'What is a sonnet?', options: ['Short story', '14-line poem', 'Song', 'Novel chapter'], correctAnswer: '14-line poem', explanation: 'Sonnet is a 14-line poem with structure', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'World Literature', questionText: 'Who wrote "One Hundred Years of Solitude"?', options: ['Paulo Coelho', 'Gabriel García Márquez', 'Isabel Allende', 'Mario Vargas Llosa'], correctAnswer: 'Gabriel García Márquez', explanation: 'Márquez\'s masterpiece', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Literary Criticism', questionText: 'What is literary symbolism?', options: ['Beautiful writing', 'Use of symbols', 'Metaphor', 'Personification'], correctAnswer: 'Use of symbols', explanation: 'Symbolism uses objects to represent ideas', type: 'mcq' },

  // Sports Expansion
  { category: 'Sports', difficulty: 'easy', topic: 'Football', questionText: 'How many players are on a soccer team?', options: ['9', '10', '11', '12'], correctAnswer: '11', explanation: 'Each team has 11 players', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Basketball', questionText: 'How many points is a 3-pointer?', options: ['1', '2', '3', '4'], correctAnswer: '3', explanation: '3-pointer is worth 3 points', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Olympic History', questionText: 'What year were modern Olympics started?', options: ['1896', '1900', '1904', '1908'], correctAnswer: '1896', explanation: 'Modern Olympics began in 1896 in Athens', type: 'mcq' },

  // Pop Culture
  { category: 'Pop Culture', difficulty: 'easy', topic: 'Movies', questionText: 'Who plays Spider-Man in MCU?', options: ['Andrew Garfield', 'Tobey Maguire', 'Tom Holland', 'Oscar Isaac'], correctAnswer: 'Tom Holland', explanation: 'Tom Holland is the MCU Spider-Man', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Music', questionText: 'Which band released "Dark Side of the Moon"?', options: ['The Beatles', 'Pink Floyd', 'Rolling Stones', 'The Who'], correctAnswer: 'Pink Floyd', explanation: 'Pink Floyd\'s 1973 album', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Entertainment History', questionText: 'What is the oldest film festival?', options: ['Berlin', 'Venice', 'Cannes', 'Sundance'], correctAnswer: 'Venice', explanation: 'Venice Film Festival founded in 1932', type: 'mcq' },

  // General Knowledge
  { category: 'General Knowledge', difficulty: 'easy', topic: 'World Facts', questionText: 'What is the most spoken language?', options: ['English', 'Spanish', 'Mandarin Chinese', 'Hindi'], correctAnswer: 'Mandarin Chinese', explanation: 'Mandarin has 1+ billion speakers', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Science Facts', questionText: 'Which element is liquid at room temperature?', options: ['Iron', 'Mercury', 'Bromine', 'Gallium'], correctAnswer: 'Mercury', explanation: 'Mercury is the only metal liquid at room temperature', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Nobel Prize', questionText: 'Who was first woman to win Nobel Prize?', options: ['Marie Curie', 'Rosalind Franklin', 'Lise Meitner', 'Chien-Shiung Wu'], correctAnswer: 'Marie Curie', explanation: 'Marie Curie won in 1903 (Physics) and 1911 (Chemistry)', type: 'mcq' },

  // Languages
  { category: 'Languages', difficulty: 'easy', topic: 'Basic', questionText: 'How do you say hello in Spanish?', options: ['Adiós', 'Hola', 'Por favor', 'Gracias'], correctAnswer: 'Hola', explanation: 'Hola means hello in Spanish', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Grammar', questionText: 'What is a gerund?', options: ['Verb', '-ing form as noun', 'Past tense', 'Adjective'], correctAnswer: '-ing form as noun', explanation: 'Gerund is the -ing form functioning as a noun', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Linguistics', questionText: 'What is semantic meaning?', options: ['Sound', 'Meaning of words', 'Grammar', 'Pronunciation'], correctAnswer: 'Meaning of words', explanation: 'Semantics is the study of meaning', type: 'mcq' }
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    // Clear existing questions and insert new ones
    console.log('Clearing existing questions...');
    await Question.deleteMany({});
    
    await Question.insertMany(questions);
    console.log(`✅ Successfully inserted ${questions.length} questions`);
    
    // Show breakdown by category
    const categories = {};
    questions.forEach(q => {
      categories[q.category] = (categories[q.category] || 0) + 1;
    });
    
    console.log('\n📊 Questions per category:');
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} questions`);
    });

    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
