function ScoreCard({ score }) {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getScoreColor = (points) => {
    const p = parseFloat(points) || 0;
    if (p >= 90) return 'from-green-500 to-emerald-500';
    if (p >= 70) return 'from-blue-500 to-cyan-500';
    if (p >= 50) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="glass-effect rounded-2xl p-6 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">
            {score.shooterName || score.name || 'Người bắn'}
          </h3>
          <p className="text-sm text-gray-400">
            {formatDate(score.timestamp)}
          </p>
        </div>
        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${getScoreColor(score.points)} flex items-center justify-center text-3xl font-bold text-white shadow-lg`}>
          {parseFloat(score.points || score.score || 0).toFixed(1)}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2">
        {score.round && score.round !== 'N/A' && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <i className="fas fa-bullseye w-4"></i>
            <span>Vòng: {score.round}</span>
          </div>
        )}
        {score.distance && score.distance !== 'N/A' && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <i className="fas fa-ruler w-4"></i>
            <span>Khoảng cách: {score.distance}</span>
          </div>
        )}
        {score.weapon && score.weapon !== 'N/A' && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <i className="fas fa-crosshairs w-4"></i>
            <span>Súng: {score.weapon}</span>
          </div>
        )}
        {score.notes && (
          <div className="flex items-start gap-2 text-sm text-gray-300 mt-3 pt-3 border-t border-white/10">
            <i className="fas fa-note-sticky w-4 mt-0.5"></i>
            <span className="flex-1">{score.notes}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ScoreCard;
