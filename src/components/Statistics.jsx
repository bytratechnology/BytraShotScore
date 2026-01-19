function Statistics({ scores }) {
  const totalShots = scores.length;
  const totalPoints = scores.reduce((sum, score) => sum + (parseFloat(score.points) || 0), 0);
  const averagePoints = totalShots > 0 ? (totalPoints / totalShots).toFixed(2) : 0;
  const maxPoints = scores.length > 0 
    ? Math.max(...scores.map(s => parseFloat(s.points) || 0))
    : 0;
  const minPoints = scores.length > 0 
    ? Math.min(...scores.map(s => parseFloat(s.points) || 0))
    : 0;

  const stats = [
    {
      label: 'Tổng lượt bắn',
      value: totalShots,
      icon: '🔫',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Tổng điểm',
      value: totalPoints.toFixed(1),
      icon: '⭐',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      label: 'Điểm trung bình',
      value: averagePoints,
      icon: '📊',
      color: 'from-purple-500 to-pink-500'
    },
    {
      label: 'Điểm cao nhất',
      value: maxPoints.toFixed(1),
      icon: '🏆',
      color: 'from-green-500 to-emerald-500'
    },
    {
      label: 'Điểm thấp nhất',
      value: minPoints.toFixed(1),
      icon: '📉',
      color: 'from-red-500 to-rose-500'
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-4xl">📈</span>
        Thống kê
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="glass-effect rounded-2xl p-6 card-hover"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{stat.icon}</span>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} opacity-20`}></div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-300">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Statistics;
