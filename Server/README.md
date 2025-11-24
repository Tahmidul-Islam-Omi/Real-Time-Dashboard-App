# Gaming Dashboard Server

Real-time gaming dashboard server built with Express and Socket.IO.

## Features

- Real-time score updates using Socket.IO
- Player registration and management
- Leaderboard tracking
- Game state synchronization across all clients
- Clean, modular architecture

## Installation

```bash
npm install
```

## Running the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## Socket.IO Events

### Client → Server

- `registerPlayer` - Register a new player
  ```js
  socket.emit('registerPlayer', { playerName: 'John' });
  ```

- `updateScore` - Update player score
  ```js
  socket.emit('updateScore', { playerName: 'John', score: 100 });
  ```

### Server → Client

- `gameState` - Current game state with leaderboard
  ```js
  socket.on('gameState', (data) => {
    console.log(data.leaderboard);
  });
  ```

- `registered` - Confirmation of player registration
  ```js
  socket.on('registered', (data) => {
    console.log(data.playerId, data.playerName);
  });
  ```

- `error` - Error messages
  ```js
  socket.on('error', (data) => {
    console.error(data.message);
  });
  ```

## Architecture

```
Server/
├── config/          # Configuration files
├── services/        # Business logic (GameService)
├── handlers/        # Socket event handlers
└── server.js        # Main server file
```

## Configuration

Default port: 3000
Default CORS origin: http://localhost:5173

You can override these with environment variables:
- `PORT`
- `CORS_ORIGIN`
- `NODE_ENV`
