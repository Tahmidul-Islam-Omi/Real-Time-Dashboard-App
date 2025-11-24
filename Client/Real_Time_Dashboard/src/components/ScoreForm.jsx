import { useState } from 'react';

function ScoreForm({ onRegister, onSendScore, isRegistered, playerName }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onRegister(name.trim());
    }
  };

  const handleScoreSubmit = (e) => {
    e.preventDefault();
    const scoreValue = parseInt(score);
    if (!isNaN(scoreValue)) {
      onSendScore(scoreValue);
      setScore('');
    }
  };

  if (!isRegistered) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
        <h2 className="text-2xl font-semibold text-white mb-6">Enter Your Name</h2>
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Player Name"
            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
          >
            Join Game
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
      <h2 className="text-2xl font-semibold text-white mb-2">
        Welcome, {playerName}!
      </h2>
      <p className="text-white/70 mb-6">Submit your score below</p>
      
      <form onSubmit={handleScoreSubmit} className="space-y-4">
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Enter your score"
          className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105"
        >
          Send Score
        </button>
      </form>
    </div>
  );
}

export default ScoreForm;
