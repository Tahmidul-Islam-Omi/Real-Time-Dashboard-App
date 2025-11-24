import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3000';

export const useSocket = () => {
  const [socket, setSocket] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    // Listen for game state updates
    newSocket.on('gameState', (data) => {
      setLeaderboard(data.leaderboard);
    });

    // Handle errors
    newSocket.on('error', (data) => {
      console.error('Socket error:', data.message);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const registerPlayer = (playerName) => {
    if (socket) {
      socket.emit('registerPlayer', { playerName });
    }
  };

  const sendScore = (playerName, score) => {
    if (socket) {
      socket.emit('updateScore', { playerName, score });
    }
  };

  return {
    leaderboard,
    registerPlayer,
    sendScore
  };
};
