import { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import ScoreForm from './ScoreForm';
import Leaderboard from './Leaderboard';

function Dashboard() {
  const [playerName, setPlayerName] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const { leaderboard, sendScore, registerPlayer } = useSocket();

  const handleRegister = (name) => {
    setPlayerName(name);
    registerPlayer(name);
    setIsRegistered(true);
  };

  const handleSendScore = (score) => {
    sendScore(playerName, score);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold text-center text-white mb-12">
          🎮 Gaming Dashboard
        </h1>

        <div className="max-w-2xl mx-auto space-y-8">
          <ScoreForm 
            onRegister={handleRegister}
            onSendScore={handleSendScore}
            isRegistered={isRegistered}
            playerName={playerName}
          />
          
          <Leaderboard leaderboard={leaderboard} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
