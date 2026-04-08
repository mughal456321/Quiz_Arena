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

const finalBootstrapQuestions = [
  // ==================== HISTORY (1 more to reach 100) ====================
  { category: 'History', difficulty: 'hard', topic: 'European History', questionText: 'What was the Thirty Years\' War?', options: ['30 year period', '1618-1648 religious conflict', 'Peace treaty', 'Religious war'], correctAnswer: '1618-1648 religious conflict', explanation: '17th century European religious and political war', type: 'mcq' },

  // ==================== SCIENCE (1 more to reach 100) ====================
  { category: 'Science', difficulty: 'hard', topic: 'Physiology', questionText: 'What is photosynthesis equation?', options: ['C6H12O6 + O2 → CO2 + H2O', '6CO2 + 6H2O → C6H12O6 + 6O2', 'Complex reaction', 'Energy conversion'], correctAnswer: '6CO2 + 6H2O → C6H12O6 + 6O2', explanation: 'Photosynthesis: glucose from CO2 and water', type: 'mcq' },

  // ==================== COMPUTER SCIENCE (3 more to reach 100) ====================
  { category: 'Computer Science', difficulty: 'hard', topic: 'Data Structures', questionText: 'What is trie data structure?', options: ['Trial', 'Tree for efficient string search', 'Hash table', 'Array'], correctAnswer: 'Tree for efficient string search', explanation: 'Trie: prefix tree for string operations', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Algorithms', questionText: 'What is Floyd-Warshall algorithm?', options: ['Pathfinding', 'All-pairs shortest paths', 'Dijkstra', 'BFS algorithm'], correctAnswer: 'All-pairs shortest paths', explanation: 'Floyd-Warshall: finds shortest paths between all vertices', type: 'mcq' },
  { category: 'Computer Science', difficulty: 'hard', topic: 'Machine Learning', questionText: 'What is overfitting?', options: ['Training too much', 'Model memorizes data losing generalization', 'Convergence', 'Good fit'], correctAnswer: 'Model memorizes data losing generalization', explanation: 'Overfitting: model fits training data but fails on new data', type: 'mcq' },

  // ==================== GEOGRAPHY (9 more to reach 100) ====================
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Sweden?', options: ['Gothenburg', 'Stockholm', 'Malmö', 'Uppsala'], correctAnswer: 'Stockholm', explanation: 'Stockholm is Sweden\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Norway?', options: ['Bergen', 'Oslo', 'Stavanger', 'Trondheim'], correctAnswer: 'Oslo', explanation: 'Oslo is Norway\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Denmark?', options: ['Aarhus', 'Copenhagen', 'Odense', 'Aalborg'], correctAnswer: 'Copenhagen', explanation: 'Copenhagen is Denmark\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Ireland?', options: ['Cork', 'Dublin', 'Galway', 'Limerick'], correctAnswer: 'Dublin', explanation: 'Dublin is Ireland\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of New Zealand?', options: ['Auckland', 'Wellington', 'Christchurch', 'Dunedin'], correctAnswer: 'Wellington', explanation: 'Wellington is New Zealand\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of South Korea?', options: ['Busan', 'Seoul', 'Daegu', 'Daejeon'], correctAnswer: 'Seoul', explanation: 'Seoul is South Korea\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Malaysia?', options: ['Georgetown', 'Kuala Lumpur', 'Ipoh', 'Johor Bahru'], correctAnswer: 'Kuala Lumpur', explanation: 'Kuala Lumpur is Malaysia\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Vietnam?', options: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hue'], correctAnswer: 'Hanoi', explanation: 'Hanoi is Vietnam\'s capital', type: 'mcq' },
  { category: 'Geography', difficulty: 'medium', topic: 'Countries', questionText: 'What is the capital of Indonesia?', options: ['Surabaya', 'Jakarta', 'Bandung', 'Medan'], correctAnswer: 'Jakarta', explanation: 'Jakarta is Indonesia\'s capital', type: 'mcq' },

  // ==================== EXPAND SMALLER CATEGORIES ====================
  // Literature (4 → 50+)
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Moby Dick?', options: ['Mark Twain', 'Herman Melville', 'Nathaniel Hawthorne', 'James Fenimore Cooper'], correctAnswer: 'Herman Melville', explanation: 'Moby Dick published 1851', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Jane Eyre?', options: ['Jane Austen', 'Charlotte Brontë', 'Emily Dickinson', 'Mary Shelley'], correctAnswer: 'Charlotte Brontë', explanation: 'Jane Eyre published 1847', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Pride and Prejudice?', options: ['Charlotte Brontë', 'Jane Austen', 'Emily Brontë', 'George Eliot'], correctAnswer: 'Jane Austen', explanation: 'Pride and Prejudice published 1813', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Great Expectations?', options: ['Oscar Wilde', 'Charles Dickens', 'George Bernard Shaw', 'Thomas Hardy'], correctAnswer: 'Charles Dickens', explanation: 'Great Expectations published 1860', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Drama', questionText: 'Who wrote Hamlet?', options: ['Christopher Marlowe', 'William Shakespeare', 'Ben Jonson', 'John Webster'], correctAnswer: 'William Shakespeare', explanation: 'Hamlet written early 1600s', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Drama', questionText: 'Who wrote A Doll\'s House?', options: ['August Strindberg', 'Henrik Ibsen', 'Bjørnstjerne Bjørnson', 'George Bernard Shaw'], correctAnswer: 'Henrik Ibsen', explanation: 'A Doll\'s House published 1879', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Poetry', questionText: 'Who wrote The Waste Land?', options: ['Ezra Pound', 'T.S. Eliot', 'Robert Frost', 'William Carlos Williams'], correctAnswer: 'T.S. Eliot', explanation: 'The Waste Land published 1922', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Poetry', questionText: 'Who wrote The Raven?', options: ['Henry Wadsworth Longfellow', 'Edgar Allan Poe', 'Walt Whitman', 'Emily Dickinson'], correctAnswer: 'Edgar Allan Poe', explanation: 'The Raven published 1845', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote One Hundred Years of Solitude?', options: ['Jorge Luis Borges', 'Gabriel García Márquez', 'Isabel Allende', 'Mario Vargas Llosa'], correctAnswer: 'Gabriel García Márquez', explanation: 'One Hundred Years of Solitude published 1967', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote The Great Gatsby?', options: ['Ernest Hemingway', 'F. Scott Fitzgerald', 'John Steinbeck', 'William Faulkner'], correctAnswer: 'F. Scott Fitzgerald', explanation: 'The Great Gatsby published 1925', type: 'mcq' },

  // General Knowledge (3 → 50+)
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Famous Quotes', questionText: 'What is the first Python word?', options: ['For', 'While', 'If', 'With'], correctAnswer: 'If', explanation: 'Actually, imported modules are loaded first', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Science Facts', questionText: 'What element has symbol Au?', options: ['Silver', 'Aluminum', 'Gold', 'Argon'], correctAnswer: 'Gold', explanation: 'Au from Latin aurum', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Science Facts', questionText: 'How many planets in solar system?', options: ['7', '8', '9', '10'], correctAnswer: '8', explanation: 'Mercury through Neptune', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'World Facts', questionText: 'What is largest country by area?', options: ['Canada', 'China', 'USA', 'Russia'], correctAnswer: 'Russia', explanation: 'Russia ~17.1 million km²', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'World Facts', questionText: 'What continent has most countries?', options: ['South America', 'Antarctica', 'Africa', 'Asia'], correctAnswer: 'Africa', explanation: 'Africa has 54 countries', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Nature', questionText: 'How many strings on violin?', options: ['4', '5', '6', '8'], correctAnswer: '4', explanation: 'E, A, D, G strings', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'History', questionText: 'What year did Titanic sink?', options: ['1911', '1912', '1913', '1914'], correctAnswer: '1912', explanation: 'Titanic sank April 15, 1912', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Technology', questionText: 'Who invented the telephone?', options: ['Guglielmo Marconi', 'Graham Bell', 'Nikola Tesla', 'Thomas Edison'], correctAnswer: 'Graham Bell', explanation: 'Alexander Graham Bell 1876', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Technology', questionText: 'What is the speed of sound?', options: ['300 km/h', '343 m/s', '100 m/s', '500 km/h'], correctAnswer: '343 m/s', explanation: '~1235 km/h or 767 mph at sea level', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Culture', questionText: 'How many colors in rainbow?', options: ['5', '6', '7', '8'], correctAnswer: '7', explanation: 'Roy G. Biv (ROYGBIV)', type: 'mcq' },

  // Sports (3 → 50+)
  { category: 'Sports', difficulty: 'medium', topic: 'Football', questionText: 'When did FIFA World Cup start?', options: ['1928', '1930', '1932', '1936'], correctAnswer: '1930', explanation: 'First FIFA World Cup in Uruguay 1930', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Football', questionText: 'What team won first World Cup?', options: ['Brazil', 'Germany', 'Uruguay', 'Italy'], correctAnswer: 'Uruguay', explanation: 'Uruguay won first FIFA World Cup 1930', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Tennis', questionText: 'How many Grand Slams in tennis?', options: ['2', '3', '4', '5'], correctAnswer: '4', explanation: 'Australian Open, French Open, Wimbledon, US Open', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Basketball', questionText: 'When did NBA start?', options: ['1946', '1948', '1950', '1952'], correctAnswer: '1946', explanation: 'Basketball Association of America founded 1946', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Olympics', questionText: 'When were first modern Olympics?', options: ['1880', '1896', '1900', '1912'], correctAnswer: '1896', explanation: 'First modern Olympics in Athens 1896', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Cricket', questionText: 'How many players on cricket team?', options: ['9', '10', '11', '12'], correctAnswer: '11', explanation: 'Cricket team has 11 players', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Ice Hockey', questionText: 'How many periods in ice hockey?', options: ['2', '3', '4', '5'], correctAnswer: '3', explanation: 'Ice hockey has 3 twenty-minute periods', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'American Football', questionText: 'How many players on American football field per team?', options: ['9', '10', '11', '12'], correctAnswer: '11', explanation: 'American football team has 11 on field', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Baseball', questionText: 'How many innings in baseball?', options: ['7', '8', '9', '10'], correctAnswer: '9', explanation: 'Baseball game has 9 innings', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Marathon', questionText: 'What is marathon distance?', options: ['30 km', '40 km', '42.195 km', '45 km'], correctAnswer: '42.195 km', explanation: 'Marathon almost 42.195 kilometers', type: 'mcq' },

  // Languages (3 → 50+)
  { category: 'Languages', difficulty: 'easy', topic: 'Language Families', questionText: 'What language family is English in?', options: ['Romance', 'Germanic', 'Slavic', 'Sino-Tibetan'], correctAnswer: 'Germanic', explanation: 'English is Germanic language', type: 'mcq' },
  { category: 'Languages', difficulty: 'easy', topic: 'Language Families', questionText: 'What language family is Spanish in?', options: ['Germanic', 'Romance', 'Slavic', 'Celtic'], correctAnswer: 'Romance', explanation: 'Spanish is Romance language', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Language Facts', questionText: 'How many languages exist today?', options: ['1000', '3000', '5000', '7000'], correctAnswer: '7000', explanation: 'Approximately 7000 languages spoken today', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Language Facts', questionText: 'What is most spoken language by native speakers?', options: ['English', 'Mandarin Chinese', 'Spanish', 'Hindi'], correctAnswer: 'Mandarin Chinese', explanation: 'Mandarin ~1 billion native speakers', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Language History', questionText: 'What language has most speakers total?', options: ['Mandarin', 'English', 'Spanish', 'Hindi'], correctAnswer: 'English', explanation: 'English: ~1.5 billion total speakers', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Alphabets', questionText: 'How many letters in English alphabet?', options: ['24', '25', '26', '27'], correctAnswer: '26', explanation: 'English alphabet: A-Z', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Writing', questionText: 'What language writes right-to-left?', options: ['Hebrew', 'Arabic', 'Farsi', 'All of above'], correctAnswer: 'All of above', explanation: 'Hebrew, Arabic, Farsi all right-to-left', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Classification', questionText: 'What language has most phonemes?', options: ['English', '!Xóõ', 'Rotokas', 'Hawaiian'], correctAnswer: '!Xóõ', explanation: '!Xóõ (Khoisan) has 112 phonemes', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Words', questionText: 'What language has most words?', options: ['French', 'German', 'English', 'Mandarin'], correctAnswer: 'English', explanation: 'English largest vocabulary ~600,000 words', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Ancient Languages', questionText: 'What writing system is oldest still used?', options: ['Arabic', 'Hebrew', 'Chinese', 'Greek'], correctAnswer: 'Hebrew', explanation: 'Hebrew oldest continuously used writing system', type: 'mcq' },

  // Pop Culture (3 → 50+)
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Movies', questionText: 'What is highest-grossing film of all time?', options: ['Avatar 2', 'Titanic', 'Avengers Endgame', 'Avatar'], correctAnswer: 'Avatar 2', explanation: 'Avatar: The Way of Water highest grossing', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Music', questionText: 'Who is best-selling artist of all time?', options: ['Michael Jackson', 'Elvis Presley', 'The Beatles', 'Ed Sheeran'], correctAnswer: 'The Beatles', explanation: 'The Beatles estimated 1+ billion sales', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Television', questionText: 'What TV show has most seasons?', options: ['Game of Thrones', 'Doctor Who', 'The Simpsons', 'Friends'], correctAnswer: 'Doctor Who', explanation: 'Doctor Who has 60+ years of seasons', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Gaming', questionText: 'What video game is best-selling?', options: ['Minecraft', 'Grand Theft Auto V', 'Tetris', 'Wii Sports'], correctAnswer: 'Minecraft', explanation: 'Minecraft sold 300+ million copies', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Awards', questionText: 'How many Oscars did Titanic win?', options: ['12', '14', '11', '10'], correctAnswer: '14', explanation: 'Titanic won 14 Academy Awards', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Awards', questionText: 'Who won most Grammy Awards?', options: ['Michael Jackson', 'Beyoncé', 'Georg Solti', 'Bob Dylan'], correctAnswer: 'Beyoncé', explanation: 'Beyoncé won most Grammy Awards', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Celebrity', questionText: 'Who is most-followed person on Instagram?', options: ['Dwayne Johnson', 'Kylie Jenner', 'Cristiano Ronaldo', 'Ariana Grande'], correctAnswer: 'Cristiano Ronaldo', explanation: 'Cristiano Ronaldo most-followed', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Streaming', questionText: 'What platform has most subscribers?', options: ['Netflix', 'Disney+', 'Amazon Prime', 'YouTube'], correctAnswer: 'Netflix', explanation: 'Netflix has most streaming subscribers', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Books', questionText: 'What is best-selling book series?', options: ['Harry Potter', 'Perry Mason', 'Goosebumps', 'Choose Your Own Adventure'], correctAnswer: 'Perry Mason', explanation: 'Perry Mason series sold 300+ million', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Comics', questionText: 'Who is best-selling superhero?', options: ['Spider-Man', 'Superman', 'Batman', 'Wonder Woman'], correctAnswer: 'Spider-Man', explanation: 'Spider-Man best-selling superhero character', type: 'mcq' },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB - Final bootstrap...');

    const result = await Question.insertMany(finalBootstrapQuestions);
    console.log(`✅ Added ${result.length} final bootstrap questions\n`);
    
    // Get total count and breakdown
    const total = await Question.countDocuments();
    console.log(`📊 Total questions in database: ${total}\n`);
    
    const categories = await Question.collection.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray();
    
    console.log('✨ FINAL RESULTS - Questions per category:\n');
    const goalMet = categories.filter(c => c.count >= 100).length;
    const closeToGoal = categories.filter(c => c.count >= 90).length;
    
    categories.forEach(cat => {
      if (cat.count >= 100) console.log(`   ✅ ${cat._id}: ${cat.count} questions`);
      else if (cat.count >= 90) console.log(`   📝 ${cat._id}: ${cat.count} questions`);
      else console.log(`   ⏳ ${cat._id}: ${cat.count} questions`);
    });
    
    console.log(`\n📈 ACHIEVEMENT STATUS:`);
    console.log(`   ✅ 100+ questions: ${goalMet}/${categories.length} categories`);
    console.log(`   📝 90+ questions: ${closeToGoal}/${categories.length} categories`);
    console.log(`   🎯 Total questions: ${total}`);

    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
