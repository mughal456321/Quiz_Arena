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

const pushSmallCategoriesTo50 = [
  // ==================== SPORTS (Need 8+ more) ====================
  { category: 'Sports', difficulty: 'easy', topic: 'Badminton', questionText: 'What sport uses racket and shuttlecock?', options: ['Tennis', 'Badminton', 'Squash', 'Ping Pong'], correctAnswer: 'Badminton', explanation: 'Badminton played with racket and shuttlecock', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Volleyball', questionText: 'How many players per team in volleyball?', options: ['5', '6', '7', '8'], correctAnswer: '6', explanation: 'Volleyball: 6 players per team on court', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Rugby', questionText: 'How many players in rugby team?', options: ['13', '15', '17', '20'], correctAnswer: '15', explanation: 'Rugby union: 15 players per side', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Archery', questionText: 'What is maximum distance in Olympic archery?', options: ['50m', '70m', '90m', '100m'], correctAnswer: '70m', explanation: 'Olympic archery 70 meters distance', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Table Tennis', questionText: 'What is height of table tennis table?', options: ['60cm', '75cm', '90cm', '100cm'], correctAnswer: '75cm', explanation: 'Table tennis table: 75cm height', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Handball', questionText: 'How many players per handball team?', options: ['6', '7', '8', '9'], correctAnswer: '7', explanation: 'Handball: 6 court + 1 goalkeeper', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Skiing', questionText: 'What Olympic ski event is fastest?', options: ['Slalom', 'Super-G', 'Downhill', 'Giant Slalom'], correctAnswer: 'Downhill', explanation: 'Downhill skiing is fastest alpine event', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Boxing', questionText: 'How many rounds in professional boxing?', options: ['8', '10', '12', '15'], correctAnswer: '12', explanation: 'Professional boxing: up to 12 rounds', type: 'mcq' },

  // ==================== LITERATURE (Need 12+ more) ====================
  { category: 'Literature', difficulty: 'easy', topic: 'Children\'s Literature', questionText: 'Who wrote Peter Pan?', options: ['J.M. Barrie', 'Roald Dahl', 'Beatrix Potter', 'Lewis Carroll'], correctAnswer: 'J.M. Barrie', explanation: 'J.M. Barrie wrote Peter Pan 1904', type: 'mcq' },
  { category: 'Literature', difficulty: 'easy', topic: 'Children\'s Literature', questionText: 'Who wrote The Lion The Witch and The Wardrobe?', options: ['Roald Dahl', 'C.S. Lewis', 'Enid Blyton', 'Beatrix Potter'], correctAnswer: 'C.S. Lewis', explanation: 'C.S. Lewis wrote Narnia series', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Children\'s Literature', questionText: 'Who wrote Charlie and the Chocolate Factory?', options: ['Beatrix Potter', 'Enid Blyton', 'Roald Dahl', 'Dr. Seuss'], correctAnswer: 'Roald Dahl', explanation: 'Roald Dahl wrote Charlie 1964', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classics', questionText: 'Who wrote Anna Karenina?', options: ['Dostoevsky', 'Leo Tolstoy', 'Ivan Turgenev', 'Mikhail Lermontov'], correctAnswer: 'Leo Tolstoy', explanation: 'Leo Tolstoy wrote Anna Karenina 1877', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Romance Novels', questionText: 'Who wrote Jane Eyre?', options: ['George Eliot', 'Charlotte Brontë', 'Emily Dickinson', 'Mary Shelley'], correctAnswer: 'Charlotte Brontë', explanation: 'Charlotte Brontë wrote Jane Eyre 1847', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'American Literature', questionText: 'Who wrote The Sun Also Rises?', options: ['John Steinbeck', 'Ernest Hemingway', 'F. Scott Fitzgerald', 'William Faulkner'], correctAnswer: 'Ernest Hemingway', explanation: 'Hemingway wrote Sun Also Rises 1926', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'American Literature', questionText: 'Who wrote Of Mice and Men?', options: ['Ernest Hemingway', 'John Steinbeck', 'William Faulkner', 'Mark Twain'], correctAnswer: 'John Steinbeck', explanation: 'John Steinbeck wrote Of Mice and Men 1937', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'African Literature', questionText: 'Who wrote Things Fall Apart?', options: ['Wole Soyinka', 'Chinua Achebe', 'Ben Okri', 'Amos Tutuola'], correctAnswer: 'Chinua Achebe', explanation: 'Chinua Achebe wrote Things Fall Apart 1958', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Latin American Literature', questionText: 'Who wrote The Autumn of the Patriarch?', options: ['Jorge Luis Borges', 'Gabriel García Márquez', 'Isabel Allende', 'Mario Vargas Llosa'], correctAnswer: 'Gabriel García Márquez', explanation: 'García Márquez wrote Autumn 1975', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Asian Literature', questionText: 'Who wrote Norwegian Wood?', options: ['Banana Yoshimoto', 'Haruki Murakami', 'Yasunari Kawabata', 'Junichirō Tanizaki'], correctAnswer: 'Haruki Murakami', explanation: 'Haruki Murakami wrote Norwegian Wood 1987', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Science Fiction', questionText: 'Who wrote Dune?', options: ['Isaac Asimov', 'Frank Herbert', 'Philip K. Dick', 'Arthur C. Clarke'], correctAnswer: 'Frank Herbert', explanation: 'Frank Herbert wrote Dune 1965', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Fantasy', questionText: 'Who wrote The Name of the Wind?', options: ['Patrick Rothfuss', 'George R.R. Martin', 'Brandon Sanderson', 'Robert Jordan'], correctAnswer: 'Patrick Rothfuss', explanation: 'Patrick Rothfuss wrote Name of Wind 2007', type: 'mcq' },

  // ==================== GENERAL KNOWLEDGE (Need 18+ more) ====================
  { category: 'General Knowledge', difficulty: 'easy', topic: 'Basic Science', questionText: 'How many continents?', options: ['5', '6', '7', '8'], correctAnswer: '7', explanation: 'Seven continents + Antarctica', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Human Body', questionText: 'How many bones in adult human body?', options: ['186', '206', '226', '246'], correctAnswer: '206', explanation: 'Adult human: 206 bones', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Human Body', questionText: 'How many muscles in human body?', options: ['500', '600', '700', '800'], correctAnswer: '600', explanation: 'Approximately 600 muscles in human body', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Human Body', questionText: 'What percentage of human body is water?', options: ['40%', '50%', '60%', '70%'], correctAnswer: '60%', explanation: 'Adult human body ~60% water', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Space', questionText: 'What is distance to Moon?', options: ['200,000 km', '300,000 km', '384,000 km', '500,000 km'], correctAnswer: '384,000 km', explanation: 'Moon ~384,400 km from Earth', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Space', questionText: 'How many moons does Mars have?', options: ['0', '1', '2', '3'], correctAnswer: '2', explanation: 'Mars has Phobos and Deimos', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Universe', questionText: 'What is light year?', options: ['Year in space', 'Distance light travels in year', 'Star measurement', 'Age of universe'], correctAnswer: 'Distance light travels in year', explanation: 'Light year: distance light travels in vacuum in year', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Biology', questionText: 'What is DNA?', options: ['Protein', 'Deoxyribonucleic acid', 'Cell component', 'Genetic material'], correctAnswer: 'All of above', explanation: 'DNA carries genetic instructions', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Biology', questionText: 'How many pairs of chromosomes?', options: ['20', '23', '46', '48'], correctAnswer: '23', explanation: 'Humans 23 pair of chromosomes (46 total)', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Chemistry', questionText: 'What is periodic table element 1?', options: ['Helium', 'Hydrogen', 'Lithium', 'Carbon'], correctAnswer: 'Hydrogen', explanation: 'Hydrogen (H) atomic number 1', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Chemistry', questionText: 'How many elements in periodic table?', options: ['100', '110', '118', '125'], correctAnswer: '118', explanation: 'Periodic table: 118 confirmed elements', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Math', questionText: 'What is Pi approximately?', options: ['2.14', '3.14', '4.14', '5.14'], correctAnswer: '3.14', explanation: 'Pi ≈ 3.14159...', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Math', questionText: 'What is value of zero factorial?', options: ['0', '1', 'Undefined', 'Infinity'], correctAnswer: '1', explanation: '0! = 1 by definition', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Language', questionText: 'How many official UN languages?', options: ['4', '6', '8', '10'], correctAnswer: '6', explanation: 'UN 6 official languages: Arabic, Chinese, English, French, Russian, Spanish', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Language', questionText: 'What language has most words in dictionary?', options: ['Mandarin', 'French', 'English', 'German'], correctAnswer: 'English', explanation: 'English dictionary: 600,000+ words', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Food', questionText: 'What food never spoils?', options: ['Honey', 'Salt', 'Rice', 'Oil'], correctAnswer: 'Honey', explanation: 'Honey never spoils, lasts indefinitely', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Food', questionText: 'What is world\'s hottest chili?', options: ['jalapeño', 'habanero', 'Carolina Reaper', 'ghost pepper'], correctAnswer: 'Carolina Reaper', explanation: 'Carolina Reaper pepper 2.2 million Scoville units', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Animals', questionText: 'How long can whale hold breath?', options: ['5 minutes', '10 minutes', '30 minutes', '1 hour'], correctAnswer: '30 minutes', explanation: 'Sperm whale can hold breath ~2 hours', type: 'mcq' },

  // ==================== POP CULTURE (Need 17+ more) ====================
  { category: 'Pop Culture', difficulty: 'easy', topic: 'Movies', questionText: 'What movie studio owns Marvel?', options: ['Warner Bros', 'Universal', 'Disney', 'Sony'], correctAnswer: 'Disney', explanation: 'Disney acquired Marvel Studios 2009', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Movies', questionText: 'Which superhero is DC Comics?', options: ['Iron Man', 'Spider-Man', 'Batman', 'Thor'], correctAnswer: 'Batman', explanation: 'Batman is DC Comics superhero', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Movies', questionText: 'Who directed Inception?', options: ['Denis Villeneuve', 'Christopher Nolan', 'Steven Spielberg', 'Martin Scorsese'], correctAnswer: 'Christopher Nolan', explanation: 'Christopher Nolan directed Inception 2010', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Movies', questionText: 'What is Spielberg\'s highest-grossing film?', options: ['Jaws', 'E.T.', 'Jurassic Park', 'War Horse'], correctAnswer: 'Jurassic Park', explanation: 'Jurassic Park Spielberg highest grosser', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Music', questionText: 'What musical genre is Eminem?', options: ['Country', 'Hip-hop/Rap', 'Rock', 'Pop'], correctAnswer: 'Hip-hop/Rap', explanation: 'Eminem: American rapper', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Music', questionText: 'Who won most Grammy Awards all time?', options: ['Michael Jackson', 'Beyoncé', 'Georg Solti', 'Quincy Jones'], correctAnswer: 'Beyoncé', explanation: 'Beyoncé holds Grammy record 32 awards', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Music', questionText: 'What is Kanye West\'s real name?', options: ['Kenneth', 'Kanye', 'Kayne', 'Kani'], correctAnswer: 'Kanye', explanation: 'Kanye Omari West born 1977', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Television', questionText: 'When did Stranger Things premiere?', options: ['2014', '2015', '2016', '2017'], correctAnswer: '2016', explanation: 'Stranger Things premiered July 15, 2016', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Television', questionText: 'How many seasons does The Office have?', options: ['7', '8', '9', '10'], correctAnswer: '9', explanation: 'The Office (US): 9 seasons', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Television', questionText: 'When did The Simpsons premiere?', options: ['1987', '1989', '1990', '1992'], correctAnswer: '1989', explanation: 'The Simpsons debuted December 17, 1989', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Gaming', questionText: 'What year was Xbox released?', options: ['2000', '2001', '2002', '2003'], correctAnswer: '2001', explanation: 'Xbox released November 15, 2001', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Gaming', questionText: 'What is Legend of Zelda protagonist name?', options: ['Zelda', 'Link', 'Ganon', 'Impa'], correctAnswer: 'Link', explanation: 'Link is protagonist (Zelda is princess)', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Kids\' Shows', questionText: 'Who is SpongeBob creator?', options: ['Nickelodeon staff', 'Stephen Hillenburg', 'Butch Hartman', 'Ren & Stimpy'], correctAnswer: 'Stephen Hillenburg', explanation: 'Stephen Hillenburg created SpongeBob 1984', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Streaming', questionText: 'When was Netflix founded?', options: ['1995', '1997', '1999', '2001'], correctAnswer: '1997', explanation: 'Netflix founded August 29, 1997', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Streaming', questionText: 'What streaming service is most expensive?', options: ['Netflix', 'Disney+', 'Hulu', 'HBO Max'], correctAnswer: 'Netflix', explanation: 'Netflix Premium tier most expensive streaming service', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Awards', questionText: 'Where are Grammy Awards held?', options: ['Los Angeles', 'New York', 'Las Vegas', 'Nashville'], correctAnswer: 'Las Vegas', explanation: 'Grammy Awards annual ceremony Las Vegas', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Fashion', questionText: 'Who is fashion designer Chanel founder?', options: ['Gabrielle Coco Chanel', 'Marie Antoinette', 'Cynthia Rowley', 'Ralph Lauren'], correctAnswer: 'Gabrielle Coco Chanel', explanation: 'Coco Chanel founded Chanel 1910', type: 'mcq' },

  // ==================== LANGUAGES (Need 37+ more) ====================
  { category: 'Languages', difficulty: 'easy', topic: 'World Languages', questionText: 'What is most spoken language?', options: ['English', 'Mandarin Chinese', 'Spanish', 'Hindi'], correctAnswer: 'Mandarin Chinese', explanation: 'Mandarin Chinese: 1+ billion native speakers', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'World Languages', questionText: 'How many native speakers of Spanish?', options: ['350M', '450M', '500M', '550M'], correctAnswer: '500M', explanation: 'Spanish: ~500 million native speakers', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'World Languages', questionText: 'What language is spoken in Brazil?', options: ['Spanish', 'English', 'Portuguese', 'French'], correctAnswer: 'Portuguese', explanation: 'Brazil speaks Portuguese', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Families', questionText: 'What family is Finnish in?', options: ['Germanic', 'Romance', 'Finno-Ugric', 'Slavic'], correctAnswer: 'Finno-Ugric', explanation: 'Finnish is Finno-Ugric language', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language Families', questionText: 'What family is Hungarian in?', options: ['Slavic', 'Finno-Ugric', 'Uralic', 'Indo-European'], correctAnswer: 'Finno-Ugric', explanation: 'Hungarian is Finno-Ugric language', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Alphabets', questionText: 'How many letters in Russian alphabet?', options: ['30', '33', '36', '39'], correctAnswer: '33', explanation: 'Cyrillic Russian: 33 letters', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Alphabets', questionText: 'What alphabet is used for Arabic?', options: ['Latin', 'Cyrillic', 'Arabic script', 'Devanagari'], correctAnswer: 'Arabic script', explanation: 'Arabic uses Arabic script RTL', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Sound Systems', questionText: 'Which major language has most consonants?', options: ['English', 'Mandarin', '!Xóõ', 'Hawaiian'], correctAnswer: '!Xóõ', explanation: '!Xóõ Khoisan language very complex', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Tonal Languages', questionText: 'Is Mandarin a tonal language?', options: ['Yes 4 tones', 'Yes 5 tones', 'No', 'Sometimes'], correctAnswer: 'Yes 4 tones', explanation: 'Mandarin: 4 main tones + neutral', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Tonal Languages', questionText: 'How many tones in Cantonese?', options: ['3', '6', '9', '12'], correctAnswer: '6', explanation: 'Cantonese has 6-9 tones', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Language History', questionText: 'What is oldest writing system?', options: ['Egyptian hieroglyphs', 'Cuneiform', 'Chinese characters', 'Phoenician'], correctAnswer: 'Cuneiform', explanation: 'Cuneiform Mesopotamia earliest 3200 BCE', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Language History', questionText: 'What is origin of English language?', options: ['Latin', 'Germanic', 'French', 'All mixed'], correctAnswer: 'All mixed', explanation: 'English mix of Germanic, French, Latin', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Extinct Languages', questionText: 'What ancient language is Latin?', options: ['Still spoken', 'Dead', 'Religious only', 'Rare'], correctAnswer: 'Dead', explanation: 'Latin extinct as native language', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Modern Usage', questionText: 'What international language for air traffic?', options: ['English', 'Spanish', 'French', 'German'], correctAnswer: 'English', explanation: 'English is aviation international language', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Modern Usage', questionText: 'What official language of UN?', options: ['6 main', 'English only', '10 languages', 'Arabic, Chinese, English, French, Russian, Spanish'], correctAnswer: 'Arabic, Chinese, English, French, Russian, Spanish', explanation: 'UN 6 official working languages', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Grammar', questionText: 'Which language has no grammatical gender?', options: ['French', 'German', 'Spanish', 'English'], correctAnswer: 'English', explanation: 'English mostly eliminated grammatical gender', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Vocabulary', questionText: 'What language borrowed most words?', options: ['French', 'English', 'Spanish', 'German'], correctAnswer: 'English', explanation: 'English borrowed from many languages', type: 'mcq' },
  { category: 'Languages', difficulty: 'medium', topic: 'Dialects', questionText: 'How many major Chinese varieties?', options: ['2', '3', '7', '12'], correctAnswer: '7', explanation: 'Chinese: Mandarin, Cantonese, Hakka, Hokkien, Xiang, Gan, Wu', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Conservation', questionText: 'How many languages face extinction?', options: ['100', '1,000', '2,000', '3,000'], correctAnswer: '2,000', explanation: 'Approximately 40% of languages endangered', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Sign Languages', questionText: 'Are sign languages universal?', options: ['Yes', 'Mostly yes', 'No different per country', 'Sometimes'], correctAnswer: 'No different per country', explanation: 'Sign languages vary by country (ASL vs BSL)', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Writing Systems', questionText: 'How many characters in Japanese hiragana?', options: ['46', '50', '52', '60'], correctAnswer: '46', explanation: 'Hiragana 46 basic characters', type: 'mcq' },
  { category: 'Languages', difficulty: 'hard', topic: 'Linguistic Features', questionText: 'What language has most irregular verbs?', options: ['English', 'German', 'French', 'Spanish'], correctAnswer: 'English', explanation: 'English has many irregular verbs (go, went, gone)', type: 'mcq' },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB - Final push to 50+...\n');

    const result = await Question.insertMany(pushSmallCategoriesTo50);
    console.log(`✅ Added ${result.length} final questions\n`);
    
    const total = await Question.countDocuments();
    console.log(`📊 Total questions in database: ${total}\n`);
    
    const categories = await Question.collection.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray();
    
    console.log('🎉 FINAL ACHIEVEMENT - Questions per category:\n');
    categories.forEach(cat => {
      if (cat.count >= 100) console.log(`   ✅ ${cat._id}: ${cat.count} questions`);
      else if (cat.count >= 50) console.log(`   ⭐ ${cat._id}: ${cat.count} questions`);
      else console.log(`   📝 ${cat._id}: ${cat.count} questions`);
    });
    
    const at100 = categories.filter(c => c.count >= 100).length;
    const at50 = categories.filter(c => c.count >= 50).length;
    
    console.log(`\n📈 FINAL STATUS:`);
    console.log(`   ✅ Categories at 100+: ${at100}/10`);
    console.log(`   ⭐ Categories at 50+: ${at50}/10`);
    console.log(`   🎯 Total Questions: ${total}`);

    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
