function Header({ onLogout, isOnline = true }) {
  return (
    <header className="glass-effect border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fas fa-bullseye text-2xl text-white"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">BytraShotScore</h1>
              <p className="text-sm text-gray-300">Hệ thống báo điểm bắn súng IoT</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isOnline ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-full border border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-300 font-medium">Đang kết nối</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full border border-red-500/30">
                <i className="fas fa-wifi-slash text-red-300"></i>
                <span className="text-sm text-red-300 font-medium">Mất kết nối</span>
              </div>
            )}
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded-lg transition-colors text-sm font-medium border border-red-500/30 flex items-center gap-2"
            >
              <i className="fas fa-right-from-bracket"></i>
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
