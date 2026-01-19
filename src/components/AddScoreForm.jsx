import { useState } from 'react';

function AddScoreForm({ onAdd }) {
  const [formData, setFormData] = useState({
    shooterName: '',
    points: '',
    round: '',
    distance: '',
    weapon: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.shooterName.trim() || !formData.points.trim()) {
      alert('Vui lòng điền đầy đủ thông tin tên và điểm số');
      return;
    }

    const scoreData = {
      shooterName: formData.shooterName.trim(),
      points: parseFloat(formData.points) || 0,
      round: formData.round.trim() || 'N/A',
      distance: formData.distance.trim() || 'N/A',
      weapon: formData.weapon.trim() || 'N/A',
      notes: formData.notes.trim() || ''
    };

    onAdd(scoreData);
    
    // Reset form
    setFormData({
      shooterName: '',
      points: '',
      round: '',
      distance: '',
      weapon: '',
      notes: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="glass-effect rounded-2xl p-6 card-hover">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-3xl">➕</span>
        Thêm điểm bắn mới
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tên người bắn <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="shooterName"
              value={formData.shooterName}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Nhập tên người bắn"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Điểm số <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              name="points"
              value={formData.points}
              onChange={handleChange}
              step="0.1"
              min="0"
              max="100"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.0 - 100.0"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Vòng bắn
            </label>
            <input
              type="text"
              name="round"
              value={formData.round}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ví dụ: Vòng 1, Vòng 2..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Khoảng cách (m)
            </label>
            <input
              type="text"
              name="distance"
              value={formData.distance}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ví dụ: 10m, 25m..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Loại súng
            </label>
            <input
              type="text"
              name="weapon"
              value={formData.weapon}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ví dụ: Súng ngắn, Súng trường..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Ghi chú
            </label>
            <input
              type="text"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ghi chú thêm..."
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          ➕ Thêm điểm bắn
        </button>
      </form>
    </div>
  );
}

export default AddScoreForm;
