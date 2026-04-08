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

// Massive expansion of questions - reaching 100+ per category
const additionalQuestions = [
  // ==================== MATHEMATICS EXPANSION ====================
  { category: 'Mathematics', difficulty: 'medium', topic: 'Sequences', questionText: 'What is the 10th term of arithmetic sequence 2, 5, 8, 11...?', options: ['29', '30', '31', '32'], correctAnswer: '29', explanation: 'a_n = 2 + (10-1)×3 = 29', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Series', questionText: 'What is the sum of first 5 natural numbers?', options: ['10', '15', '20', '25'], correctAnswer: '15', explanation: '1+2+3+4+5 = 15', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Set Theory', questionText: 'What is the cardinality of power set of {1,2,3}?', options: ['6', '8', '9', '12'], correctAnswer: '8', explanation: 'Power set has 2^3 = 8 elements', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Logic', questionText: 'What is De Morgan\'s Law?', options: ['p OR q', 'NOT(p AND q) = NOT(p) OR NOT(q)', 'Distributive law', 'Commutative law'], correctAnswer: 'NOT(p AND q) = NOT(p) OR NOT(q)', explanation: 'De Morgan\'s law relates AND and OR through negation', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Number Theory', questionText: 'What is a prime number?', options: ['Divisible by 2', 'Only divisors 1 and itself', 'Even number', 'Greater than 10'], correctAnswer: 'Only divisors 1 and itself', explanation: 'Prime has exactly two distinct positive divisors', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Number Theory', questionText: 'What is the fundamental theorem of arithmetic?', options: ['All numbers are prime', 'Every integer is unique product of primes', 'Primes are infinite', 'All integers are even'], correctAnswer: 'Every integer is unique product of primes', explanation: 'Every integer > 1 has unique prime factorization', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Functions', questionText: 'What is a bijective function?', options: ['Both injective and surjective', 'One-to-one only', 'Onto only', 'Neither'], correctAnswer: 'Both injective and surjective', explanation: 'Bijection is one-to-one and onto', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Real Analysis', questionText: 'What is continuity?', options: ['Differentiable', 'No jumps in function', 'Always increasing', 'Always positive'], correctAnswer: 'No jumps in function', explanation: 'Continuous function has no breaks', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Abstract Algebra', questionText: 'What is a group?', options: ['Set', 'Set with operation satisfying axioms', 'Only numbers', 'Mathematical structure'], correctAnswer: 'Set with operation satisfying axioms', explanation: 'Group has closure, associativity, identity, inverse', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Abstract Algebra', questionText: 'What is a field?', options: ['Commutative ring', 'Ring with multiplicative inverse', 'Algebraic structure', 'Vector space'], correctAnswer: 'Ring with multiplicative inverse', explanation: 'Field: ring where every nonzero element invertible', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Ratios', questionText: 'What is 3:5 as fraction?', options: ['3/5', '5/3', '8/5', '3/8'], correctAnswer: '3/5', explanation: '3:5 means 3/5', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'easy', topic: 'Ratios', questionText: 'If ratio is 2:3:5, and total is 100, what is first part?', options: ['20', '30', '50', '25'], correctAnswer: '20', explanation: '2/(2+3+5) × 100 = 20', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Variation', questionText: 'What is direct variation?', options: ['y = x²', 'y = k/x', 'y = kx', 'y = x + k'], correctAnswer: 'y = kx', explanation: 'Direct variation: y proportional to x', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'medium', topic: 'Matrices', questionText: 'What is matrix transpose?', options: ['Inverse', 'Flip rows and columns', 'Determinant', 'Trace'], correctAnswer: 'Flip rows and columns', explanation: 'Transpose swaps rows with columns', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Matrices', questionText: 'What is matrix rank?', options: ['Determinant', 'Diagonal sum', 'Dimension of row space', 'Number of rows'], correctAnswer: 'Dimension of row space', explanation: 'Rank is the dimension of row/column space', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Optimization', questionText: 'What is linear programming?', options: ['Programming languages', 'Optimization with linear constraints', 'Computer code', 'Algorithm design'], correctAnswer: 'Optimization with linear constraints', explanation: 'Linear programming optimizes linear objective subject to constraints', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Optimization', questionText: 'What is gradient descent?', options: ['Downhill movement', 'Iterative optimization', 'Calculus operation', 'Algorithm'], correctAnswer: 'Iterative optimization', explanation: 'Gradient descent minimizes function iteratively', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Discrete Math', questionText: 'What is a graph in discrete math?', options: ['Chart', 'Vertices and edges', 'Function plot', 'Data visualization'], correctAnswer: 'Vertices and edges', explanation: 'Graph consists of vertices connected by edges', type: 'mcq' },  
  { category: 'Mathematics', difficulty: 'hard', topic: 'Discrete Math', questionText: 'What is a spanning tree?', options: ['Directed graph', 'Tree including all vertices', 'Acyclic graph', 'Complete graph'], correctAnswer: 'Tree including all vertices', explanation: 'Spanning tree connects all vertices without cycles', type: 'mcq' },
  { category: 'Mathematics', difficulty: 'hard', topic: 'Game Theory', questionText: 'What is Nash equilibrium?', options: ['Score outcome', 'No player benefits from changing', 'Cooperative solution', 'Random outcome'], correctAnswer: 'No player benefits from changing', explanation: 'Nash equilibrium: no player improves by unilateral deviation', type: 'mcq' },

  // ==================== SCIENCE EXPANSION ====================
  { category: 'Science', difficulty: 'medium', topic: 'Reproduction', questionText: 'What is asexual reproduction?', options: ['Two parents', 'One parent', 'Fusion', 'Mitosis'], correctAnswer: 'One parent', explanation: 'Asexual reproduction: offspring from one parent', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Evolution', questionText: 'What is natural selection?', options: ['Random change', 'Heritable trait survival', 'Mutation', 'Gene drift'], correctAnswer: 'Heritable trait survival', explanation: 'Natural selection: organisms with advantageous traits survive', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Evolution', questionText: 'What is speciation?', options: ['Extinction', 'Species formation', 'Adaptation', 'Migration'], correctAnswer: 'Species formation', explanation: 'Speciation: evolutionary process of new species formation', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Molecular Biology', questionText: 'What is transcription?', options: ['DNA to DNA', 'DNA to RNA', 'RNA to protein', 'Protein to RNA'], correctAnswer: 'DNA to RNA', explanation: 'Transcription converts DNA to mRNA', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Molecular Biology', questionText: 'What is translation?', options: ['mRNA to DNA', 'DNA to protein', 'mRNA to protein', 'Protein to mRNA'], correctAnswer: 'mRNA to protein', explanation: 'Translation converts mRNA to protein at ribosome', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Biochemistry', questionText: 'What is ATP?', options: ['Protein', 'Amino acid', 'Energy molecule', 'Enzyme'], correctAnswer: 'Energy molecule', explanation: 'ATP provides cellular energy (adenosine triphosphate)', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Biochemistry', questionText: 'What are lipids?', options: ['Carbohydrates', 'Water-repelling molecules', 'Proteins', 'Nucleic acids'], correctAnswer: 'Water-repelling molecules', explanation: 'Lipids are nonpolar molecules for storage and structure', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Microbiology', questionText: 'What is a pathogen?', options: ['Healthy organism', 'Disease-causing agent', 'Immune cell', 'Nutrient'], correctAnswer: 'Disease-causing agent', explanation: 'Pathogens cause disease (bacteria, virus, fungi)', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Immunology', questionText: 'What is antibody specificity?', options: ['All antigens', 'Specific antigen recognition', 'General defense', 'Blood type'], correctAnswer: 'Specific antigen recognition', explanation: 'Each antibody recognizes specific antigens', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Virology', questionText: 'What is a virus?', options: ['Cell', 'Living organism', 'Genetic material in protein coat', 'Bacteria'], correctAnswer: 'Genetic material in protein coat', explanation: 'Virus: DNA/RNA wrapped in protein (acellular)', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Embryology', questionText: 'What is gastrulation?', options: ['Cell division', 'Tissue layer formation', 'Organ development', 'Birth'], correctAnswer: 'Tissue layer formation', explanation: 'Gastrulation forms germ layers (ecto, meso, endo)', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Neurology', questionText: 'What is synapse?', options: ['Brain region', 'Neural cell boundary', 'Connection between neurons', 'Nerve ending'], correctAnswer: 'Connection between neurons', explanation: 'Synapse: space where neurons transmit signals', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Neurology', questionText: 'What is neurotransmitter?', options: ['Nerve cell', 'Chemical messenger', 'Brain part', 'Synapse type'], correctAnswer: 'Chemical messenger', explanation: 'Neurotransmitters transmit signals across synapses', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Endocrinology', questionText: 'What is hormone?', options: ['Enzyme', 'Chemical messenger', 'Protein type', 'Vitamin'], correctAnswer: 'Chemical messenger', explanation: 'Hormones regulate body functions', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Physiology', questionText: 'What is homeostasis?', options: ['Disease state', 'Change', 'Stable internal environment', 'Growth'], correctAnswer: 'Stable internal environment', explanation: 'Homeostasis: maintaining stable internal conditions', type: 'mcq' },
  { category: 'Science', difficulty: 'easy', topic: 'Botany', questionText: 'What is chlorophyll?', options: ['Root system', 'Green pigment', 'Flower part', 'Stem structure'], correctAnswer: 'Green pigment', explanation: 'Chlorophyll absorbs light for photosynthesis', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Botany', questionText: 'What is xylem?', options: ['Leaf tissue', 'Water transport tissue', 'Nutrient storage', 'Flower part'], correctAnswer: 'Water transport tissue', explanation: 'Xylem transports water and minerals upward', type: 'mcq' },
  { category: 'Science', difficulty: 'medium', topic: 'Botany', questionText: 'What is phloem?', options: ['Root tissue', 'Nutrient transport tissue', 'Water transport', 'Bark'], correctAnswer: 'Nutrient transport tissue', explanation: 'Phloem transports sugars throughout plant', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Ecology', questionText: 'What is carrying capacity?', options: ['Food amount', 'Maximum population size', 'Resource type', 'Growth rate'], correctAnswer: 'Maximum population size', explanation: 'Carrying capacity: max population environment supports', type: 'mcq' },
  { category: 'Science', difficulty: 'hard', topic: 'Ecology', questionText: 'What is succession?', options: ['Competition', 'Species change over time', 'Migration', 'Adaptation'], correctAnswer: 'Species change over time', explanation: 'Succession: predictable community change over time', type: 'mcq' },

  // ==================== HISTORY EXPANSION ====================
  { category: 'History', difficulty: 'easy', topic: 'Ancient Civilizations', questionText: 'What ancient civilization built the Great Wall?', options: ['Rome', 'Egypt', 'China', 'India'], correctAnswer: 'China', explanation: 'Great Wall built to protect China', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Ancient Egypt', questionText: 'What were Egyptian pyramids used for?', options: ['Storage', 'Tombs', 'Temples', 'Palaces'], correctAnswer: 'Tombs', explanation: 'Pyramids housed pharaohs\' remains', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Ancient Rome', questionText: 'What was the Roman Republic?', options: ['Monarchy', 'Dictatorship', 'Government by citizens', 'Empire'], correctAnswer: 'Government by citizens', explanation: 'Republic: res publica (public thing)', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Ancient Greece', questionText: 'What was the Athenian democracy?', options: ['Monarchy', 'Direct citizen rule', 'Military rule', 'Theocracy'], correctAnswer: 'Direct citizen rule', explanation: 'Athens: direct democracy of male citizens', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Classical Antiquity', questionText: 'What was the Pax Romana?', options: ['War period', 'Peace period under Augustus-180 AD', 'Trade route', 'Military alliance'], correctAnswer: 'Peace period under Augustus-180 AD', explanation: 'Pax Romana: relatively peaceful period in Roman Empire', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Medieval Europe', questionText: 'What was feudalism?', options: ['Democracy', 'Land and service system', 'Religious government', 'Global trade'], correctAnswer: 'Land and service system', explanation: 'Feudalism: nobles granted land for military service', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Medieval Europe', questionText: 'What was chivalry?', options: ['Weapon', 'Code of knight conduct', 'War strategy', 'Religious order'], correctAnswer: 'Code of knight conduct', explanation: 'Chivalry: idealized knight behavior code', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Medieval Europe', questionText: 'What was the Black Death?', options: ['Dark ages', 'Plague pandemic', 'War', 'Famine'], correctAnswer: 'Plague pandemic', explanation: '1347-1353 plague killed millions', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Age of Exploration', questionText: 'Who spread Christianity in 1500s?', options: ['Explorers', 'Merchants', 'Missionaries', 'All of above'], correctAnswer: 'All of above', explanation: 'Christian expansion through various means', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Age of Enlightenment', questionText: 'What was the Enlightenment?', options: ['Religious movement', 'Intellectual movement emphasizing reason', 'Art period', 'War'], correctAnswer: 'Intellectual movement emphasizing reason', explanation: '17th-18th century emphasis on science and reason', type: 'mcq' },
  { category: 'History', difficulty: 'medium', topic: 'Slavery History', questionText: 'When did transatlantic slave trade end?', options: ['1700', '1800', '1865', '1900'], correctAnswer: '1865', explanation: 'US slavery abolished 1865', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Civil Rights', questionText: 'What was apartheid?', options: ['Government system', 'Racial separation in South Africa', 'Colonization', 'Segregation law'], correctAnswer: 'Racial separation in South Africa', explanation: 'Apartheid: 1948-1994 South African racial system', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Modern History', questionText: 'What caused the Great Depression?', options: ['Stock market crash', 'War', 'Drought', 'Banking failure'], correctAnswer: 'Stock market crash', explanation: '1929 stock market crash triggered depression', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Cold War', questionText: 'What was McCarthyism?', options: ['Movement', 'Anti-communist witch hunt', 'Political party', 'War strategy'], correctAnswer: 'Anti-communist witch hunt', explanation: '1950s anti-communist investigations in US', type: 'mcq' },
  { category: 'History', difficulty: 'hard', topic: 'Modern Asia', questionText: 'What was the Cultural Revolution?', options: ['Art movement', 'China\'s chaos period 1966-76', 'Educational reform', 'Economic policy'], correctAnswer: 'China\'s chaos period 1966-76', explanation: 'Mao\'s Cultural Revolution transformed China', type: 'mcq' },

  // ==================== GEOGRAPHY EXPANSION ====================
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of Russia?', options: ['St. Petersburg', 'Moscow', 'Siberia', 'Vladivostok'], correctAnswer: 'Moscow', explanation: 'Moscow is Russia\'s capital and largest city', type: 'mcq' },
  { category: 'Geography', difficulty: 'easy', topic: 'Capitals', questionText: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'], correctAnswer: 'Canberra', explanation: 'Canberra purpose-built as capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Switzerland?', options: ['Zurich', 'Geneva', 'Bern', 'Lausanne'], correctAnswer: 'Bern', explanation: 'Bern is Switzerland\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'How many countries are in Europe?', options: ['40', '44', '50', '60'], correctAnswer: '44', explanation: 'Europe has 44 recognized countries (by UN)', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Physical Geography', questionText: 'What is the Equator?', options: ['Prime meridian', '0° latitude line', 'Tropic', 'Circle'], correctAnswer: '0° latitude line', explanation: 'Equator divides Earth into hemispheres', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Latitude/Longitude', questionText: 'What are coordinates used for?', options: ['Measuring distance', 'Location identification', 'Time zones', 'Temperature'], correctAnswer: 'Location identification', explanation: 'Coordinates pinpoint locations on Earth', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Time Zones', questionText: 'How many time zones are there?', options: ['12', '24', '32', '36'], correctAnswer: '24', explanation: '24 one-hour time zones around Earth', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Biomes', questionText: 'What is tundra?', options: ['Forest', 'Treeless frozen area', 'Desert', 'Grassland'], correctAnswer: 'Treeless frozen area', explanation: 'Tundra: cold, permafrost region', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Ocean Features', questionText: 'What is the Mariana Trench?', options: ['Mountain', 'Deepest ocean point', 'Island', 'Strait'], correctAnswer: 'Deepest ocean point', explanation: 'Mariana Trench: 11,037 m deep', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Geology', questionText: 'What are tectonic plates?', options: ['Rock layers', 'Large crustal segments', 'Mountain ranges', 'Crystal structures'], correctAnswer: 'Large crustal segments', explanation: 'Tectonic plates form Earth\'s crust', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Geology', questionText: 'What is subduction?', options: ['Rise of plates', 'Plate descent into mantle', 'Plate collision', 'Seafloor spreading'], correctAnswer: 'Plate descent into mantle', explanation: 'Subduction: oceanic plate going under continental', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Meteorology', questionText: 'What is El Niño?', options: ['Wind', 'Ocean temperature anomaly', 'Storm', 'Ocean current'], correctAnswer: 'Ocean temperature anomaly', explanation: 'El Niño: warm Pacific ocean current', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Climate Systems', questionText: 'What is albedo?', options: ['Wind', 'Surface reflectivity', 'Temperature', 'Humidity'], correctAnswer: 'Surface reflectivity', explanation: 'Albedo: fraction of light reflected', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Urban Geography', questionText: 'What is urban sprawl?', options: ['City growth structured', 'Uncontrolled urban expansion', 'Population density', 'Building height'], correctAnswer: 'Uncontrolled urban expansion', explanation: 'Urban sprawl: outward uncontrolled city growth', type: 'mcq' },
  { category: 'Geography', difficulty: 'hard', topic: 'Human Geography', questionText: 'What is cultural diffusion?', options: ['Culture separation', 'Spread of cultural elements', 'Population migration', 'Language change'], correctAnswer: 'Spread of cultural elements', explanation: 'Cultural diffusion: cultural traits spreading geographically', type: 'mcq' },

  // ==================== MORE COMPUTER SCIENCE ====================
  { category: 'Computer Science', difficulty: 'easy', topic: 'Programming', questionText: 'What is a variable?', options: ['Case', 'Data container with name', 'Keyword', 'Function'], correctAnswer: 'Data container with name', explanation: 'Variable stores values with identifier', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'easy', topic: 'Programming', questionText: 'What is an array?', options: ['Single variable', 'Collection of elements', 'Loop', 'Function'], correctAnswer: 'Collection of elements', explanation: 'Array: ordered collection of same-type elements', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'medium', topic: 'Data Structures', questionText: 'What is linked list?', options: ['Array', 'Nodes with pointers', 'Queue', 'Tree'], correctAnswer: 'Nodes with pointers', explanation: 'Linked list: nodes connected by pointers', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'medium', topic: 'Data Structures', questionText: 'What is difference between array and linked list?', options: ['Same', 'Array indexed, linked list sequential', 'Linked list faster', 'Array is dynamic'], correctAnswer: 'Array indexed, linked list sequential', explanation: 'Array: random access; Linked list: sequential', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Data Structures', questionText: 'What is AVL tree?', options: ['Binary tree', 'Self-balancing BST', 'Hash table', 'Heap'], correctAnswer: 'Self-balancing BST', explanation: 'AVL tree maintains height balance', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Algorithms', questionText: 'What is Big-O notation?', options: ['Algorithm name', 'Time/space complexity', 'Program size', 'Function definition'], correctAnswer: 'Time/space complexity', explanation: 'Big-O describes algorithm efficiency worst case', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Algorithms', questionText: 'What is dynamic programming?', options: ['Changing program', 'Solving overlapping subproblems', 'Memory management', 'Multithreading'], correctAnswer: 'Solving overlapping subproblems', explanation: 'Dynamic programming: caching subproblem solutions', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Algorithms', questionText: 'What is greedy algorithm?', options: ['Selects best immediately', 'Locally optimal choice', 'Always correct', 'Slowest method'], correctAnswer: 'Locally optimal choice', explanation: 'Greedy makes best choice at each step', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Programming Languages', questionText: 'What is compiled language?', options: ['Interpreted', 'Translated to machine code before running', 'Runtime interpreted', 'No compilation'], correctAnswer: 'Translated to machine code before running', explanation: 'Compile: source → machine code → execute', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Programming Languages', questionText: 'What is interpreted language?', options: ['Pre-compiled', 'Executed line by line', 'Machine code', 'Assembly'], correctAnswer: 'Executed line by line', explanation: 'Interpreter: execute source directly', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'OOP Concepts', questionText: 'What is inheritance?', options: ['Data copying', 'Traits from parent class', 'Interface implementation', 'Code duplication'], correctAnswer: 'Traits from parent class', explanation: 'Child class inherits parent properties', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'OOP Concepts', questionText: 'What is polymorphism?', options: ['Many shapes', 'Multiple implementations', 'Object method', 'Interface usage'], correctAnswer: 'Multiple implementations', explanation: 'Poly: many, morph: form', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Software Design', questionText: 'What is MVC pattern?', options: ['Memory management', 'Model-View-Controller', 'Multiple variables', 'Modular code'], correctAnswer: 'Model-View-Controller', explanation: 'MVC separates data, UI, logic', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Software Architecture', questionText: 'What is clean code?', options: ['No comments', 'Readable, maintainable code', 'Minimal code', 'Compact code'], correctAnswer: 'Readable, maintainable code', explanation: 'Clean code is understandable and changeable', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Software Architecture', questionText: 'What is DRY principle?', options: ['No water', 'Don\'t Repeat Yourself', 'Code drying', 'Data reduction'], correctAnswer: 'Don\'t Repeat Yourself', explanation: 'DRY: avoid code duplication', type: 'mcq' },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB - Adding additional questions...');

    const result = await Question.insertMany(additionalQuestions);
    console.log(`✅ Added ${result.length} additional questions`);
    
    // Get total count and breakdown
    const total = await Question.countDocuments();
    console.log(`\n📊 Total questions in database: ${total}`);
    
    const categories = await Question.collection.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray();
    
    console.log('\nQuestions per category:');
    categories.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} questions`);
    });

    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
