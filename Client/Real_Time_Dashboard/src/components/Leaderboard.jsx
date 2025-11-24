function Leaderboard({ leaderboard }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        🏆 Leaderboard
      </h2>
      
      {leaderboard.length === 0 ? (
        <p className="text-white/60 text-center py-8">
          No players yet. Be the first to join!
        </p>
      ) : (
        <div className="space-y-3">
          {leaderboard.map((player, index) => (
            <div
              key={player.id}
              className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                index === 0
                  ? 'bg-gradient-to-r from-yellow-500/30 to-orange-500/30 border-2 border-yellow-400/50'
                  : index === 1
                  ? 'bg-gradient-to-r from-gray-400/30 to-gray-500/30 border-2 border-gray-400/50'
                  : index === 2
                  ? 'bg-gradient-to-r from-orange-700/30 to-orange-800/30 border-2 border-orange-600/50'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-bold text-white w-8">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </span>
                <span className="text-lg font-semibold text-white">
                  {player.name}
                </span>
              </div>
              <span className="text-2xl font-bold text-white">
                {player.score}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
