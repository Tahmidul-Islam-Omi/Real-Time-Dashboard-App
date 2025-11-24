/**
 * Socket event handlers for the gaming dashboard
 */
export const setupSocketHandlers = (io, gameService) => {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Send current game state to newly connected client
    socket.emit('gameState', gameService.getGameState());

    /**
     * Handle score updates from clients
     */
    socket.on('updateScore', (data) => {
      const { playerName, score } = data;
      
      if (!playerName || typeof score !== 'number') {
        socket.emit('error', { message: 'Invalid data format' });
        return;
      }

      // Update player score
      const player = gameService.updatePlayerScore(socket.id, playerName, score);
      
      // Broadcast updated game state to all clients
      io.emit('gameState', gameService.getGameState());
      
      console.log(`Score updated: ${playerName} - ${score}`);
    });

    /**
     * Handle player registration
     */
    socket.on('registerPlayer', (data) => {
      const { playerName } = data;
      
      if (!playerName) {
        socket.emit('error', { message: 'Player name is required' });
        return;
      }

      gameService.updatePlayerScore(socket.id, playerName, 0);
      
      socket.emit('registered', { 
        playerId: socket.id, 
        playerName 
      });
      
      io.emit('gameState', gameService.getGameState());
      
      console.log(`Player registered: ${playerName}`);
    });

    /**
     * Handle client disconnect
     */
    socket.on('disconnect', () => {
      const player = gameService.getPlayer(socket.id);
      if (player) {
        gameService.removePlayer(socket.id);
        io.emit('gameState', gameService.getGameState());
        console.log(`Player disconnected: ${player.name}`);
      } else {
        console.log(`Client disconnected: ${socket.id}`);
      }
    });
  });
};
