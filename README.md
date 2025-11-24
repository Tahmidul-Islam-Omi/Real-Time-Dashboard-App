# 🎮 Real-Time Gaming Dashboard

A real-time gaming dashboard application built with React, Express, and Socket.IO. Players can register, submit scores, and view live leaderboard updates across all connected clients.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)
![React](https://img.shields.io/badge/react-19.2.0-blue)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Socket.IO Events](#socketio-events)
- [Architecture](#architecture)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Real-time Updates**: Instant leaderboard synchronization across all clients using Socket.IO
- **Player Registration**: Simple name-based registration system
- **Score Submission**: Players can submit scores that update the leaderboard in real-time
- **Live Leaderboard**: Sorted leaderboard with medal indicators for top 3 players
- **Auto Disconnect Handling**: Players are automatically removed when they disconnect
- **Responsive UI**: Beautiful gradient design with glassmorphism effects
- **Clean Architecture**: Modular, maintainable code structure

## 🛠 Tech Stack

### Frontend
- **React 19.2** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time communication

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.IO** - WebSocket library for real-time communication
- **ES6 Modules** - Modern JavaScript module system

## 📁 Project Structure

```
Real Time Dashboard App/
├── Client/
│   └── Real_Time_Dashboard/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Dashboard.jsx      # Main container component
│       │   │   ├── ScoreForm.jsx      # Registration & score submission
│       │   │   └── Leaderboard.jsx    # Leaderboard display
│       │   ├── hooks/
│       │   │   └── useSocket.js       # Socket.IO custom hook
│       │   ├── App.jsx                # Root component
│       │   ├── main.jsx               # Entry point
│       │   └── index.css              # Tailwind imports
│       ├── public/                    # Static assets
│       ├── index.html                 # HTML template
│       ├── package.json               # Dependencies
│       ├── vite.config.js             # Vite configuration
│       └── tailwind.config.js         # Tailwind configuration
│
└── Server/
    ├── config/
    │   └── config.js                  # Server configuration
    ├── services/
    │   └── GameService.js             # Game logic & state management
    ├── handlers/
    │   └── socketHandlers.js          # Socket.IO event handlers
    ├── server.js                      # Main server file
    └── package.json                   # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Real Time Dashboard App"
   ```

2. **Install Server Dependencies**
   ```bash
   cd Server
   npm install
   ```

3. **Install Client Dependencies**
   ```bash
   cd ../Client/Real_Time_Dashboard
   npm install
   ```

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Start the Server:**
```bash
cd Server
npm run dev
```
Server runs on: `http://localhost:3000`

**Terminal 2 - Start the Client:**
```bash
cd Client/Real_Time_Dashboard
npm run dev
```
Client runs on: `http://localhost:5173`

### Production Mode

**Build the Client:**
```bash
cd Client/Real_Time_Dashboard
npm run build
```

**Start the Server:**
```bash
cd Server
npm start
```

## 📡 Socket.IO Events

### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `registerPlayer` | `{ playerName: string }` | Register a new player |
| `updateScore` | `{ playerName: string, score: number }` | Update player's score |

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `gameState` | `{ totalPlayers, lastUpdate, leaderboard[] }` | Current game state with sorted leaderboard |
| `registered` | `{ playerId: string, playerName: string }` | Confirmation of successful registration |
| `error` | `{ message: string }` | Error message |

### Example Usage

**Register a Player:**
```javascript
socket.emit('registerPlayer', { playerName: 'John' });
```

**Submit a Score:**
```javascript
socket.emit('updateScore', { playerName: 'John', score: 100 });
```

**Listen for Leaderboard Updates:**
```javascript
socket.on('gameState', (data) => {
  console.log(data.leaderboard);
  // [{ id, name, score, lastUpdate }, ...]
});
```

## 🏗 Architecture

### Backend Architecture

```
┌─────────────────┐
│   server.js     │  ← Entry point, Socket.IO setup
└────────┬────────┘
         │
    ┌────▼─────────────────┐
    │ socketHandlers.js    │  ← Event handling logic
    └────────┬─────────────┘
             │
        ┌────▼──────────┐
        │ GameService   │  ← Business logic & state
        └───────────────┘
```

**Design Patterns:**
- **Service Layer Pattern**: Business logic separated in `GameService`
- **Event-Driven Architecture**: Socket.IO event handlers
- **Singleton Pattern**: Single `GameService` instance manages all game state

### Frontend Architecture

```
┌──────────────┐
│ Dashboard    │  ← Smart component (state & logic)
└──────┬───────┘
       │
   ┌───▼────────────┬──────────────┐
   │                │              │
┌──▼─────────┐  ┌──▼──────────┐  ┌▼────────────┐
│ ScoreForm  │  │ Leaderboard │  │ useSocket   │
└────────────┘  └─────────────┘  └─────────────┘
  Presentational   Presentational   Custom Hook
```

**Design Patterns:**
- **Container/Presentational Pattern**: Smart vs dumb components
- **Custom Hooks**: Reusable Socket.IO logic
- **Controlled Components**: Form state management

## ⚙️ Configuration

### Server Configuration

**Environment Variables:**
```bash
PORT=3000                           # Server port
CORS_ORIGIN=http://localhost:5173   # Allowed client origin
NODE_ENV=development                # Environment
```

**Default Settings:**
- Port: `3000`
- CORS Origin: `http://localhost:5173`
- Ping Interval: `25000ms`
- Ping Timeout: `60000ms`

### Client Configuration

**Socket.IO Connection:**
```javascript
// src/hooks/useSocket.js
const SOCKET_URL = 'http://localhost:3000';
```

Update this URL if your server runs on a different host/port.

## 🎨 UI Features

- **Glassmorphism Design**: Semi-transparent cards with backdrop blur
- **Gradient Backgrounds**: Purple-blue-indigo gradient
- **Medal System**: 🥇🥈🥉 for top 3 players
- **Responsive Layout**: Works on desktop and mobile
- **Real-time Animations**: Smooth transitions and hover effects

## 🔒 Security Considerations

- CORS configured to allow specific origins
- Input validation on server side
- Socket.IO connection authentication can be added
- Rate limiting can be implemented for production

## 🧪 Testing

**Test Socket.IO Connection:**
```javascript
// Browser console
socket.emit('registerPlayer', { playerName: 'Test' });
```

**Test Disconnection:**
- Close browser tab
- Check server logs for disconnect message
- Verify player removed from leaderboard

## 📝 API Documentation

### GameService Methods

| Method | Parameters | Returns | Description |
|--------|-----------|---------|-------------|
| `updatePlayerScore` | `playerId, playerName, score` | `player` | Add/update player |
| `getLeaderboard` | - | `player[]` | Get sorted leaderboard |
| `getPlayer` | `playerId` | `player` | Get specific player |
| `removePlayer` | `playerId` | `boolean` | Remove player |
| `getGameState` | - | `gameState` | Get full game state |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Socket.IO for real-time communication
- Tailwind CSS for styling utilities
- React team for the amazing framework
- Vite for blazing fast development experience

## 📞 Support

For support, email tahmidulislamomi09@gmail.com or open an issue in the repository.

---

**Made with ❤️ and ☕**
