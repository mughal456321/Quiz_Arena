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

const smallCategoriesExpansion = [
  // ==================== SPORTS (Target: 50+) ====================
  // Football/Soccer
  { category: 'Sports', difficulty: 'easy', topic: 'Football', questionText: 'How many players per team in football?', options: ['9', '10', '11', '12'], correctAnswer: '11', explanation: 'Football/soccer: 11 players per team on field', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Football', questionText: 'When was FIFA founded?', options: ['1900', '1904', '1910', '1920'], correctAnswer: '1904', explanation: 'FIFA founded May 21, 1904', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Football', questionText: 'What country won 2022 World Cup?', options: ['France', 'Argentina', 'Brazil', 'Germany'], correctAnswer: 'Argentina', explanation: 'Argentina won 2022 FIFA World Cup', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Football', questionText: 'Who is Pelé?', options: ['Brazilian coach', 'Brazilian football legend', 'Goalkeeper', 'Referee'], correctAnswer: 'Brazilian football legend', explanation: 'Pelé: three-time World Cup winner', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Football', questionText: 'How many times did Brazil win World Cup?', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'Brazil won World Cup 5 times (1958, 1962, 1970, 1994, 2002)', type: 'mcq' },
  
  // Tennis
  { category: 'Sports', difficulty: 'easy', topic: 'Tennis', questionText: 'How many sets in tennis match?', options: ['2', '3', '4', '5'], correctAnswer: '3', explanation: 'Best of 3 sets in tennis (men 5 in Grand Slams)', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Tennis', questionText: 'What is French Open played on?', options: ['Grass', 'Hard court', 'Clay', 'Concrete'], correctAnswer: 'Clay', explanation: 'French Open Wimbledon on clay surface', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Tennis', questionText: 'What is Wimbledon played on?', options: ['Clay', 'Concrete', 'Grass', 'Hard court'], correctAnswer: 'Grass', explanation: 'Wimbledon Championships on grass court', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Tennis', questionText: 'Who won most Grand Slam titles?', options: ['Roger Federer', 'Rafael Nadal', 'Novak Djokovic', 'Andy Murray'], correctAnswer: 'Novak Djokovic', explanation: 'Djokovic holds record for most Grand Slam titles (~24)', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Tennis', questionText: 'What is Roland Garros?', options: ['Tennis tournament', 'French Open', 'Paris stadium', 'All of above'], correctAnswer: 'All of above', explanation: 'Roland Garros is name for French Open', type: 'mcq' },
  
  // Basketball
  { category: 'Sports', difficulty: 'easy', topic: 'Basketball', questionText: 'How many points for 3-pointer in basketball?', options: ['2', '3', '4', '5'], correctAnswer: '3', explanation: 'Shot beyond 3-point line worth 3 points', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Basketball', questionText: 'How long is basketball game?', options: ['3 quarters', '4 quarters', '2 halves', '5 periods'], correctAnswer: '4 quarters', explanation: 'Basketball: 4 quarters of 12 minutes each', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Basketball', questionText: 'When did Michael Jordan retire?', options: ['1993', '1999', '2003', '2005'], correctAnswer: '2003', explanation: 'Michael Jordan last played 2002-03 season', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Basketball', questionText: 'How many championships did Michael Jordan win?', options: ['4', '5', '6', '7'], correctAnswer: '6', explanation: 'Michael Jordan won 6 NBA championships (1991-93, 1996-98)', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Basketball', questionText: 'What is "assist" in basketball?', options: ['Help', 'Pass leading to score', 'Rebound help', 'Defense support'], correctAnswer: 'Pass leading to score', explanation: 'Assist: pass directly leading to basket', type: 'mcq' },
  
  // Baseball
  { category: 'Sports', difficulty: 'easy', topic: 'Baseball', questionText: 'How many bases in baseball diamond?', options: ['3', '4', '5', '6'], correctAnswer: '4', explanation: 'Baseball: Home, 1st, 2nd, 3rd base', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Baseball', questionText: 'What is home run?', options: ['Running home', 'Hit around all bases', 'Fast run', 'Long hit'], correctAnswer: 'Hit around all bases', explanation: 'Home run: hit ball and circle all bases scoring', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Baseball', questionText: 'How many players on baseball field per team?', options: ['9', '10', '11', '12'], correctAnswer: '9', explanation: 'Baseball: 9 players per team field', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Baseball', questionText: 'What is "strikeout"?', options: ['Missing all pitches', 'Pitcher throws 3 strikes', 'Batter swings 3 times', 'Unsucccessful swing'], correctAnswer: 'Pitcher throws 3 strikes', explanation: 'Strikeout: batter fails to hit after 3 strikes', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Baseball', questionText: 'What famous hitter hit 73 home runs?', options: ['Babe Ruth', 'Barry Bonds', 'Hank Aaron', 'Mark McGwire'], correctAnswer: 'Barry Bonds', explanation: 'Barry Bonds single-season record: 73 home runs (2001)', type: 'mcq' },
  
  // Golf
  { category: 'Sports', difficulty: 'medium', topic: 'Golf', questionText: 'How many holes in golf course?', options: ['9', '18', '27', '36'], correctAnswer: '18', explanation: 'Standard golf course: 18 holes', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Golf', questionText: 'What is "birdie" in golf?', options: ['One over par', 'One under par', 'Two under par', 'Par score'], correctAnswer: 'One under par', explanation: 'Birdie: one stroke under par', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Golf', questionText: 'What is "eagle" in golf?', options: ['Two under par', 'Three under par', 'Par score', 'Birdie'], correctAnswer: 'Two under par', explanation: 'Eagle: two strokes under par', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Golf', questionText: 'Who won most PGA Championships?', options: ['Tiger Woods', 'Jack Nicklaus', 'Phil Mickelson', 'Rory McIlroy'], correctAnswer: 'Jack Nicklaus', explanation: 'Jack Nicklaus: 18 major championships', type: 'mcq' },
  
  // Olympics
  { category: 'Sports', difficulty: 'easy', topic: 'Olympics', questionText: 'How often are Olympics held?', options: ['Every 2 years', 'Every 4 years', 'Every 5 years', 'Annual'], correctAnswer: 'Every 4 years', explanation: 'Summer and Winter Olympics every 4 years', type: 'mcq' },
  { category: 'Sports', difficulty: 'medium', topic: 'Olympics', questionText: 'Where were 2020 Summer Olympics held?', options: ['Rio', 'Tokyo', 'Paris', 'Beijing'], correctAnswer: 'Tokyo', explanation: '2020 Olympics held in Tokyo, Japan', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Olympics', questionText: 'Who won most Olympic gold medals?', options: ['Carl Lewis', 'Mark Spitz', 'Usain Bolt', 'Michael Phelps'], correctAnswer: 'Michael Phelps', explanation: 'Michael Phelps: 23 Olympic gold medals', type: 'mcq' },
  
  // Swimming
  { category: 'Sports', difficulty: 'medium', topic: 'Swimming', questionText: 'What is "laps" in swimming?', options: ['Slow movement', 'Back and forth pool lengths', 'Fast sprint', 'Diving'], correctAnswer: 'Back and forth pool lengths', explanation: 'Lap: distance from one end to other', type: 'mcq' },
  { category: 'Sports', difficulty: 'hard', topic: 'Swimming', questionText: 'What swimmer is "fastest"?', options: ['Katie Ledecky', 'Michael Phelps', 'Caeleb Dressel', 'Nathan Adrian'], correctAnswer: 'Caeleb Dressel', explanation: 'Caeleb Dressel holds sprint speed records', type: 'mcq' },

  // ==================== LITERATURE (Target: 50+) ====================
  { category: 'Literature', difficulty: 'easy', topic: 'Classic Literature', questionText: 'Who wrote Sherlock Holmes?', options: ['Mark Twain', 'Arthur Conan Doyle', 'Oscar Wilde', 'Rudyard Kipling'], correctAnswer: 'Arthur Conan Doyle', explanation: 'Arthur Conan Doyle created Sherlock Holmes', type: 'mcq' },
  { category: 'Literature', difficulty: 'easy', topic: 'Classic Literature', questionText: 'Who wrote Dracula?', options: ['Mary Shelley', 'Bram Stoker', 'Robert Louis Stevenson', 'H.G. Wells'], correctAnswer: 'Bram Stoker', explanation: 'Bram Stoker published Dracula 1897', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Frankenstein?', options: ['Mary Shelley', 'Robert Louis Stevenson', 'Bram Stoker', 'H.G. Wells'], correctAnswer: 'Mary Shelley', explanation: 'Mary Shelley wrote Frankenstein 1818', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote The Picture of Dorian Gray?', options: ['Oscar Wilde', 'George Bernard Shaw', 'W.B. Yeats', 'Samuel Beckett'], correctAnswer: 'Oscar Wilde', explanation: 'Oscar Wilde wrote Dorian Gray 1890', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote Wuthering Heights?', options: ['Charlotte Brontë', 'George Eliot', 'Emily Brontë', 'Anne Brontë'], correctAnswer: 'Emily Brontë', explanation: 'Emily Brontë wrote Wuthering Heights 1847', type: 'mcq' },
  { category: 'Literature', difficulty: 'medium', topic: 'Classic Literature', questionText: 'Who wrote The Strange Case of Dr. Jekyll and Mr. Hyde?', options: ['Oscar Wilde', 'Robert Louis Stevenson', 'H.G. Wells', 'Bram Stoker'], correctAnswer: 'Robert Louis Stevenson', explanation: 'Robert Louis Stevenson wrote Jekyll and Hyde', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Classic Literature', questionText: 'Who wrote The Invisible Man?', options: ['H.G. Wells', 'Jules Verne', 'Arthur Conan Doyle', 'Bram Stoker'], correctAnswer: 'H.G. Wells', explanation: 'H.G. Wells wrote The Invisible Man 1897', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Classic Literature', questionText: 'Who wrote Journey to the Center of the Earth?', options: ['Jules Verne', 'H.G. Wells', 'Arthur Conan Doyle', 'Edgar Allan Poe'], correctAnswer: 'Jules Verne', explanation: 'Jules Verne wrote Journey 1864', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote The Catcher in the Rye?', options: ['Harper Lee', 'J.D. Salinger', 'Ernest Hemingway', 'John Steinbeck'], correctAnswer: 'J.D. Salinger', explanation: 'J.D. Salinger wrote Catcher 1951', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote To Kill a Mockingbird?', options: ['Carson McCullers', 'Harper Lee', 'Flannery O\'Connor', 'Eudora Welty'], correctAnswer: 'Harper Lee', explanation: 'Harper Lee wrote Mockingbird 1960', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote The Lord of the Rings?', options: ['C.S. Lewis', 'J.R.R. Tolkien', 'Terry Pratchett', 'George R.R. Martin'], correctAnswer: 'J.R.R. Tolkien', explanation: 'J.R.R. Tolkien wrote LOTR trilogy', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote Harry Potter?', options: ['Stephen King', 'J.K. Rowling', 'Terry Pratchett', 'Philip Pullman'], correctAnswer: 'J.K. Rowling', explanation: 'J.K. Rowling wrote Harry Potter series', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote 1984?', options: ['Ray Bradbury', 'George Orwell', 'Aldous Huxley', 'Anthony Burgess'], correctAnswer: 'George Orwell', explanation: 'George Orwell wrote 1984 1949', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Modern Literature', questionText: 'Who wrote Brave New World?', options: ['George Orwell', 'Ray Bradbury', 'Aldous Huxley', 'Philip K. Dick'], correctAnswer: 'Aldous Huxley', explanation: 'Aldous Huxley wrote Brave New World 1932', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Drama', questionText: 'Who wrote Romeo and Juliet?', options: ['Christopher Marlowe', 'William Shakespeare', 'Ben Jonson', 'John Webster'], correctAnswer: 'William Shakespeare', explanation: 'Shakespeare wrote Romeo and Juliet early 1600s', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Drama', questionText: 'Who wrote Macbeth?', options: ['Christopher Marlowe', 'William Shakespeare', 'Ben Jonson', 'John Webster'], correctAnswer: 'William Shakespeare', explanation: 'Shakespeare wrote Macbeth early 1600s', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Drama', questionText: 'Who wrote Waiting for Godot?', options: ['Samuel Beckett', 'Harold Pinter', 'Tom Stoppard', 'David Hare'], correctAnswer: 'Samuel Beckett', explanation: 'Samuel Beckett wrote Waiting for Godot 1952', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Poetry', questionText: 'Who wrote The Love Song of J. Alfred Prufrock?', options: ['Robert Frost', 'Ezra Pound', 'T.S. Eliot', 'Richard Lovelace'], correctAnswer: 'T.S. Eliot', explanation: 'T.S. Eliot wrote Prufrock 1915', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Poetry', questionText: 'Who wrote The Road Not Taken?', options: ['Carl Sandburg', 'Robert Frost', 'Wallace Stevens', 'Marianne Moore'], correctAnswer: 'Robert Frost', explanation: 'Robert Frost wrote The Road Not Taken 1916', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Ancient Literature', questionText: 'Who wrote The Odyssey?', options: ['Unknown author', 'Homer', 'Virgil', 'Ovid'], correctAnswer: 'Homer', explanation: 'Homer wrote The Odyssey in ancient Greece', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'Ancient Literature', questionText: 'What is The Iliad about?', options: ['Odyssey journey', 'Trojan War', 'Greek mythology', 'Ancient battles'], correctAnswer: 'Trojan War', explanation: 'Homer\'s Iliad: Trojan War story', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'World Literature', questionText: 'Who wrote Crime and Punishment?', options: ['Leo Tolstoy', 'Fyodor Dostoevsky', 'Ivan Turgenev', 'Nikolai Gogol'], correctAnswer: 'Fyodor Dostoevsky', explanation: 'Dostoevsky wrote Crime and Punishment 1866', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'World Literature', questionText: 'Who wrote War and Peace?', options: ['Fyodor Dostoevsky', 'Leo Tolstoy', 'Ivan Turgenev', 'Mikhail Lermontov'], correctAnswer: 'Leo Tolstoy', explanation: 'Leo Tolstoy wrote War and Peace 1869', type: 'mcq' },
  { category: 'Literature', difficulty: 'hard', topic: 'World Literature', questionText: 'Who wrote The Odyssey author is?', options: ['Blind poet', 'Homer', 'Unknown Greek', 'Ionian writer'], correctAnswer: 'Homer', explanation: 'Homer traditional author of Odyssey', type: 'mcq' },

  // ==================== GENERAL KNOWLEDGE (Target: 50+) ====================
  { category: 'General Knowledge', difficulty: 'easy', topic: 'Science Facts', questionText: 'What is the boiling point of water?', options: ['50°C', '100°C', '150°C', '200°C'], correctAnswer: '100°C', explanation: 'Water boils at 100°C at sea level', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'easy', topic: 'Science Facts', questionText: 'What is freezing point of water?', options: ['-50°C', '0°C', '50°C', '100°C'], correctAnswer: '0°C', explanation: 'Water freezes at 0°C (32°F)', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Science Facts', questionText: 'What is atomic number of Carbon?', options: ['4', '6', '8', '12'], correctAnswer: '6', explanation: 'Carbon (C) atomic number 6', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Science Facts', questionText: 'What is atomic number of Oxygen?', options: ['6', '8', '10', '12'], correctAnswer: '8', explanation: 'Oxygen (O) atomic number 8', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'World Facts', questionText: 'What is smallest country by area?', options: ['Monaco', 'Luxembourg', 'Vatican City', 'San Marino'], correctAnswer: 'Vatican City', explanation: 'Vatican City: 0.439 km²', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'World Facts', questionText: 'What is most populated country?', options: ['USA', 'India', 'China', 'Indonesia'], correctAnswer: 'India', explanation: 'India has largest population ~1.4 billion', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'World Facts', questionText: 'How many countries have no coastline?', options: ['20', '40', '50', '60'], correctAnswer: '50', explanation: 'Approximately 50 landlocked countries', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Nature', questionText: 'How many species of animals?', options: ['500k', '1M', '7M', '10M'], correctAnswer: '7M', explanation: 'Estimated 7 million animal species', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'easy', topic: 'History', questionText: 'When was Internet invented?', options: ['1960s', '1970s', '1980s', '1990s'], correctAnswer: '1960s', explanation: 'ARPANET (Internet precursor) 1969', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Technology', questionText: 'Who invented electricity?', options: ['Benjamin Franklin', 'Thomas Edison', 'Nikola Tesla', 'Michael Faraday'], correctAnswer: 'Michael Faraday', explanation: 'Faraday discovered electromagnetic induction', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Technology', questionText: 'Who invented the light bulb?', options: ['Nikola Tesla', 'Thomas Edison', 'Benjamin Franklin', 'Joseph Swan'], correctAnswer: 'Thomas Edison', explanation: 'Edison invented practical incandescent light bulb', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Technology', questionText: 'Who invented the airplane?', options: ['Charles Lindbergh', 'Wright Brothers', 'Otto Lilienthal', 'Octave Chanute'], correctAnswer: 'Wright Brothers', explanation: 'Wilbur and Orville Wright first powered flight 1903', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Technology', questionText: 'When was automobile invented?', options: ['1700s', '1800s', '1900s', '1920s'], correctAnswer: '1800s', explanation: 'Karl Benz invented automobile 1885', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'easy', topic: 'Geography', questionText: 'What is Equator?', options: ['Prime meridian', 'Widest circle around Earth', '0° latitude', 'All of above'], correctAnswer: 'All of above', explanation: 'Equator at 0° latitude divides hemispheres', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Geography', questionText: 'What continent has deepest point?', options: ['Asia', 'Antarctica', 'South America', 'Pacific Ocean'], correctAnswer: 'Asia', explanation: 'Mariana Trench (deepest) near Asia', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Culture', questionText: 'What is the oldest religion?', options: ['Christianity', 'Islam', 'Hinduism', 'Judaism'], correctAnswer: 'Hinduism', explanation: 'Hinduism oldest major religion (~1500 BCE)', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'hard', topic: 'Culture', questionText: 'How many days in lunar year?', options: ['354', '365', '384', '400'], correctAnswer: '354', explanation: 'Lunar year: 12 lunar months ~354 days', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Music', questionText: 'How many strings on guitar?', options: ['4', '5', '6', '7'], correctAnswer: '6', explanation: 'Standard acoustic/electric guitar: 6 strings', type: 'mcq' },
  { category: 'General Knowledge', difficulty: 'medium', topic: 'Music', questionText: 'What are music notes?', options: ['Do, Re, Me, Fa, So, La, Ti, Do', 'A, B, C, D, E, F, G', 'Both', 'Neither'], correctAnswer: 'Both', explanation: 'Both notation systems exist', type: 'mcq' },

  // ==================== POP CULTURE (Target: 50+) ====================
  { category: 'Pop Culture', difficulty: 'easy', topic: 'Movies', questionText: 'What is highest-grossing movie franchise?', options: ['Star Wars', 'Marvel', 'Fast & Furious', 'Harry Potter'], correctAnswer: 'Marvel', explanation: 'Marvel Cinematic Universe highest-grossing franchise', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Movies', questionText: 'When was first Avatar released?', options: ['2007', '2009', '2011', '2013'], correctAnswer: '2009', explanation: 'Avatar released December 2009', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Movies', questionText: 'What studio produced Avengers?', options: ['Universal', 'Warner Bros', 'Marvel Studios', 'Disney'], correctAnswer: 'Marvel Studios', explanation: 'Marvel Studios produced Avengers movies', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Movies', questionText: 'Who directed Titanic?', options: ['Steven Spielberg', 'James Cameron', 'Martin Scorsese', 'Christopher Nolan'], correctAnswer: 'James Cameron', explanation: 'James Cameron directed Titanic 1997', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Movies', questionText: 'How many Academy Awards did Titanic win?', options: ['11', '14', '16', '18'], correctAnswer: '14', explanation: 'Titanic won 14 Academy Awards', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Music', questionText: 'Who is famous rapper 50 Cent real name?', options: ['Curtis Brown', 'Curtis Jackson', 'Cameron Phillips', 'Christopher Evans'], correctAnswer: 'Curtis Jackson', explanation: '50 Cent real name: Curtis James Jackson III', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Music', questionText: 'What band is Coldplay from?', options: ['British rock', 'Alternative rock', 'Both', 'Pop rock'], correctAnswer: 'Both', explanation: 'Coldplay: British alternative/pop rock band', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Music', questionText: 'How many members in Metallica?', options: ['3', '4', '5', '6'], correctAnswer: '4', explanation: 'Metallica: 4 member thrash metal band', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Music', questionText: 'When did Beatles break up?', options: ['1965', '1969', '1972', '1975'], correctAnswer: '1970', explanation: 'The Beatles disbanded April 10, 1970', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Television', questionText: 'When did Friends premiere?', options: ['1993', '1994', '1995', '1996'], correctAnswer: '1994', explanation: 'Friends premiered September 22, 1994', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Television', questionText: 'How many seasons did Game of Thrones have?', options: ['7', '8', '9', '10'], correctAnswer: '8', explanation: 'Game of Thrones: 8 seasons', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Television', questionText: 'When did Breaking Bad premiere?', options: ['2006', '2008', '2009', '2010'], correctAnswer: '2008', explanation: 'Breaking Bad premiered January 20, 2008', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Gaming', questionText: 'What year was Fortnite released?', options: ['2016', '2017', '2018', '2019'], correctAnswer: '2017', explanation: 'Fortnite released July 25, 2017', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Gaming', questionText: 'What is best-selling video game?', options: ['PUBG', 'Minecraft', 'Call of Duty', 'GTA V'], correctAnswer: 'Minecraft', explanation: 'Minecraft: 300+ million copies sold', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Gaming', questionText: 'When was first PlayStation released?', options: ['1992', '1994', '1995', '1996'], correctAnswer: '1994', explanation: 'PlayStation released December 3, 1994', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Anime', questionText: 'What is "anime"?', options: ['Cartoon', 'Japanese animation', 'Hand-drawn', 'All of above'], correctAnswer: 'All of above', explanation: 'Anime: Japanese animated shows/films', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Disney', questionText: 'When was Disney founded?', options: ['1920', '1923', '1925', '1928'], correctAnswer: '1923', explanation: 'Walt Disney Studios founded October 16, 1923', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'hard', topic: 'Disney', questionText: 'What was first Disney animated feature?', options: ['Mickey Mouse', 'Snow White', 'Cinderella', 'Sleeping Beauty'], correctAnswer: 'Snow White', explanation: 'Snow White and Seven Dwarfs 1937 first feature', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Celebrity', questionText: 'Who is Oprah Winfrey famous for?', options: ['Singing', 'Talk show', 'Acting only', 'Politics'], correctAnswer: 'Talk show', explanation: 'Oprah: famous talk show host and producer', type: 'mcq' },
  { category: 'Pop Culture', difficulty: 'medium', topic: 'Celebrity', questionText: 'What is Taylor Swift known for?', options: ['Acting', 'Music' , 'Producing', 'Modeling'], correctAnswer: 'Music', explanation: 'Taylor Swift: Grammy-winning singer-songwriter', type: 'mcq' },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz-arena';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB - Expanding small categories...\n');

    const result = await Question.insertMany(smallCategoriesExpansion);
    console.log(`✅ Added ${result.length} questions to small categories\n`);
    
    // Get total and breakdown
    const total = await Question.countDocuments();
    console.log(`📊 Total questions in database: ${total}\n`);
    
    const categories = await Question.collection.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray();
    
    console.log('📈 UPDATED - Questions per category:\n');
    categories.forEach(cat => {
      if (cat.count >= 100) console.log(`   ✅ ${cat._id}: ${cat.count} questions`);
      else if (cat.count >= 50) console.log(`   ⭐ ${cat._id}: ${cat.count} questions`);
      else if (cat.count >= 30) console.log(`   📝 ${cat._id}: ${cat.count} questions`);
      else console.log(`   ⏳ ${cat._id}: ${cat.count} questions`);
    });
    
    console.log(`\n🎉 Categories at 100+: ${categories.filter(c => c.count >= 100).length}`);
    console.log(`⭐ Categories at 50+: ${categories.filter(c => c.count >= 50).length}`);

    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
