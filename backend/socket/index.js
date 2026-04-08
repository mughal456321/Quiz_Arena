import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Question from '../models/Question.js';
import Battle from '../models/Battle.js';

const activeBattles = new Map();

export const setupSocket = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.query.token;
      
      if (token) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-passwordHash');
        if (user) {
          socket.user = user;
        }
      }
      next();
    } catch (error) {
      console.error('Socket auth error:', error.message);
      next();
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    if (socket.user) {
      socket.join(`user:${socket.user._id}`);
      console.log(`   User: ${socket.user.username} (${socket.user._id})`);
    }

    socket.on('create_battle', async (data, callback) => {
      try {
        const { category, difficulty } = data;
        
        const questions = await Question.aggregate([
          { $match: { category, difficulty } },
          { $sample: { size: 10 } }
        ]);

        if (questions.length === 0) {
          socket.emit('error', { message: 'Not enough questions for this category/difficulty' });
          callback({ error: 'Not enough questions' });
          return;
        }

        const battleId = `battle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        
        activeBattles.set(battleId, {
          id: battleId,
          inviteCode,
          player1: socket.user,
          player2: null,
          category,
          difficulty,
          questions: questions.map(q => ({
            _id: q._id,
            questionText: q.questionText,
            options: q.options,
            type: q.type,
            correctAnswer: q.correctAnswer // Keep this for validation
          })),
          player1Answers: [],
          player2Answers: [],
          player1Score: 0,
          player2Score: 0,
          status: 'waiting',
          currentQuestion: 0
        });

        socket.join(battleId);
        console.log(`⚔️  Battle created: ${battleId} (${inviteCode})`);
        
        socket.emit('battle_created', { 
          battleId, 
          inviteCode,
          category,
          difficulty
        });
        callback({ 
          battleId, 
          inviteCode,
          category,
          difficulty
        });
      } catch (err) {
        console.error('Create battle error:', err);
        socket.emit('error', { message: err.message });
        callback({ error: err.message });
      }
    });

    socket.on('join_battle', async (data, callback) => {
      try {
        const { battleId, inviteCode } = data;
        const searchId = battleId || inviteCode;
        
        const battle = activeBattles.get(searchId);
        
        if (!battle) {
          socket.emit('error', { message: 'Battle not found' });
          callback({ error: 'Battle not found' });
          return;
        }

        if (battle.player2) {
          socket.emit('error', { message: 'Battle is full' });
          callback({ error: 'Battle is full' });
          return;
        }

        if (battle.player1._id.equals(socket.user._id)) {
          socket.emit('error', { message: 'Cannot play with yourself' });
          callback({ error: 'Cannot play with yourself' });
          return;
        }

        battle.player2 = socket.user;
        battle.status = 'ready';
        
        socket.join(searchId);

        const battleInfo = {
          battleId: searchId,
          player1: {
            _id: battle.player1._id,
            username: battle.player1.username
          },
          player2: {
            _id: battle.player2._id,
            username: battle.player2.username
          },
          category: battle.category,
          difficulty: battle.difficulty
        };

        io.to(searchId).emit('battle_ready', battleInfo);
        callback(battleInfo);

        // Send notifications to both players
        io.to(`user:${battle.player1._id}`).emit('notification', {
          title: '✅ Opponent Joined!',
          message: `${socket.user.username} has joined your battle. Battle starting in 3 seconds...`,
          type: 'info'
        });

        io.to(`user:${socket.user._id}`).emit('notification', {
          title: '✅ Battle Joined!',
          message: `You've joined ${battle.player1.username}'s battle. Get ready!`,
          type: 'success'
        });

        console.log(`✅ Player2 joined battle: ${searchId}`);

        setTimeout(() => {
          if (activeBattles.has(searchId)) {
            const b = activeBattles.get(searchId);
            b.status = 'active';
            b.startedAt = Date.now();
            
            // Send first question with correctAnswer stripped for client
            const q = b.questions[0];
            io.to(searchId).emit('battle_start', {
              battleId: searchId,
              question: {
                _id: q._id,
                questionText: q.questionText,
                options: q.options,
                type: q.type
                // Note: correctAnswer NOT sent to client
              },
              questionNumber: 1,
              totalQuestions: b.questions.length,
              timePerQuestion: 30000
            });

            console.log(`🎮 Battle started: ${searchId}`);
          }
        }, 3000);
      } catch (err) {
        console.error('Join battle error:', err);
        socket.emit('error', { message: err.message });
        callback({ error: err.message });
      }
    });

    socket.on('battle_answer', async (data) => {
      try {
        const { battleId, answer, questionIndex } = data;
        
        const battle = activeBattles.get(battleId);
        if (!battle || battle.status !== 'active') {
          socket.emit('error', { message: 'Battle is not active' });
          return;
        }

        const isPlayer1 = socket.user._id.equals(battle.player1._id);
        const playerAnswers = isPlayer1 ? battle.player1Answers : battle.player2Answers;
        
        // Prevent duplicate answers
        if (playerAnswers.some(a => a.questionIndex === questionIndex)) {
          socket.emit('error', { message: 'Answer already submitted' });
          return;
        }

        const question = battle.questions[questionIndex];
        if (!question) {
          socket.emit('error', { message: 'Question not found' });
          return;
        }

        const isCorrect = answer === question.correctAnswer;
        
        playerAnswers.push({
          questionId: question._id,
          questionIndex,
          answer,
          isCorrect,
          timestamp: Date.now()
        });

        if (isCorrect) {
          if (isPlayer1) {
            battle.player1Score++;
          } else {
            battle.player2Score++;
          }
        }

        io.to(battleId).emit('answer_result', {
          playerId: socket.user._id,
          isCorrect,
          player1Score: battle.player1Score,
          player2Score: battle.player2Score,
          questionIndex: questionIndex
        });

        const nextQuestion = questionIndex + 1;
        if (nextQuestion < battle.questions.length) {
          battle.currentQuestion = nextQuestion;
          
          setTimeout(() => {
            const q = battle.questions[nextQuestion];
            io.to(battleId).emit('next_question', {
              question: {
                _id: q._id,
                questionText: q.questionText,
                options: q.options,
                type: q.type
              },
              questionNumber: nextQuestion + 1,
              questionIndex: nextQuestion,
              player1Score: battle.player1Score,
              player2Score: battle.player2Score
            });
          }, 2000);
        } else {
          // Battle ended
          battle.status = 'completed';
          battle.completedAt = Date.now();
          
          const winner = battle.player1Score > battle.player2Score 
            ? battle.player1 
            : battle.player2Score > battle.player1Score 
              ? battle.player2 
              : null;

          const isDraw = battle.player1Score === battle.player2Score;
          
          if (!isDraw && winner) {
            const K = 32;
            const winnerElo = winner.eloRating;
            const loser = winner._id.equals(battle.player1._id) ? battle.player2 : battle.player1;
            const loserElo = loser.eloRating;
            
            const expectedWinner = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
            const eloChange = Math.round(K * (1 - expectedWinner));

            await User.updateOne(
              { _id: winner._id },
              { 
                $inc: { 
                  'battleStats.wins': 1,
                  eloRating: eloChange
                }
              }
            );
            
            await User.updateOne(
              { _id: loser._id },
              { 
                $inc: { 'battleStats.losses': 1 },
                $inc: { eloRating: -eloChange }
              }
            );

            // Send with notifications to both players
            io.to(`user:${winner._id}`).emit('battle_result', {
              title: '🏆 Victory!',
              message: `You defeated ${loser.username}! (+${eloChange} ELO)`,
              winner: winner._id,
              opponentName: loser.username,
              type: 'success'
            });

            io.to(`user:${loser._id}`).emit('battle_result', {
              title: '⚔️ Battle Result',
              message: `You lost to ${winner.username}. (-${eloChange} ELO)`,
              winner: winner._id,
              opponentName: winner.username,
              type: 'info'
            });

            console.log(`🏆 Winner: ${winner.username} (+${eloChange} ELO)`);
          } else {
            await User.updateOne(
              { _id: battle.player1._id },
              { $inc: { 'battleStats.draws': 1 } }
            );
            await User.updateOne(
              { _id: battle.player2._id },
              { $inc: { 'battleStats.draws': 1 } }
            );

            // Send draw notifications to both players
            io.to(`user:${battle.player1._id}`).emit('battle_result', {
              title: '🤝 Draw!',
              message: `Your battle with ${battle.player2.username} ended in a draw`,
              winner: null,
              opponentName: battle.player2.username,
              type: 'info'
            });

            io.to(`user:${battle.player2._id}`).emit('battle_result', {
              title: '🤝 Draw!',
              message: `Your battle with ${battle.player1.username} ended in a draw`,
              winner: null,
              opponentName: battle.player1.username,
              type: 'info'
            });

            console.log(`🤝 Draw battle`);
          }

          io.to(battleId).emit('battle_end', {
            battleId,
            player1Score: battle.player1Score,
            player2Score: battle.player2Score,
            winner: winner ? {
              _id: winner._id,
              username: winner.username
            } : null,
            isDraw,
            duration: battle.completedAt - battle.startedAt
          });

          activeBattles.delete(battleId);
          console.log(`🏁 Battle ended: ${battleId}`);
        }
      } catch (err) {
        console.error('Battle answer error:', err);
        socket.emit('error', { message: err.message });
      }
    });

    socket.on('emoji', (data) => {
      const { battleId, emoji } = data;
      socket.to(battleId).emit('emoji', {
        userId: socket.user._id,
        username: socket.user.username,
        emoji
      });
    });

    socket.on('disconnect', () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  return io;
};
