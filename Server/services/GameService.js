/**
 * GameService - Manages game state and player scores
 */
class GameService {
  constructor() {
    this.players = new Map();
    this.gameState = {
      totalPlayers: 0,
      lastUpdate: Date.now()
    };
  }

  /**
   * Add or update a player's score
   */
  updatePlayerScore(playerId, playerName, score) {
    const player = {
      id: playerId,
      name: playerName,
      score: score,
      lastUpdate: Date.now()
    };

    this.players.set(playerId, player);
    this.gameState.totalPlayers = this.players.size;
    this.gameState.lastUpdate = Date.now();

    return player;
  }

  /**
   * Get all players sorted by score (descending)
   */
  getLeaderboard() {
    return Array.from(this.players.values())
      .sort((a, b) => b.score - a.score);
  }

  /**
   * Get a specific player's data
   */
  getPlayer(playerId) {
    return this.players.get(playerId);
  }

  /**
   * Remove a player
   */
  removePlayer(playerId) {
    const removed = this.players.delete(playerId);
    if (removed) {
      this.gameState.totalPlayers = this.players.size;
      this.gameState.lastUpdate = Date.now();
    }
    return removed;
  }

  /**
   * Get current game state
   */
  getGameState() {
    return {
      ...this.gameState,
      leaderboard: this.getLeaderboard()
    };
  }

  /**
   * Reset all scores
   */
  resetGame() {
    this.players.clear();
    this.gameState = {
      totalPlayers: 0,
      lastUpdate: Date.now()
    };
  }
}

export default GameService;
