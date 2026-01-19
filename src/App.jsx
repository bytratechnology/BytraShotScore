import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from './firebase/config';
import ScoreCard from './components/ScoreCard';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [firebaseError, setFirebaseError] = useState(null);

  // Kiểm tra trạng thái đăng nhập từ localStorage khi component mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('bytrashotscore_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Theo dõi trạng thái kết nối internet
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setFirebaseError(null);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setFirebaseError('Mất kết nối internet. Vui lòng kiểm tra kết nối mạng.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Lưu trạng thái đăng nhập vào localStorage
  const handleLogin = (success) => {
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('bytrashotscore_auth', 'true');
    }
  };

  // Xử lý đăng xuất
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('bytrashotscore_auth');
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    if (!isOnline) {
      setLoading(false);
      setFirebaseError('Mất kết nối internet. Không thể tải dữ liệu.');
      return;
    }

    const scoresRef = ref(database, 'scores');
    
    // Lắng nghe thay đổi real-time
    const unsubscribe = onValue(
      scoresRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const scoresArray = Object.entries(data).map(([id, score]) => ({
            id,
            ...score,
            timestamp: score.timestamp || Date.now()
          }));
          // Sắp xếp theo thời gian mới nhất
          scoresArray.sort((a, b) => b.timestamp - a.timestamp);
          setScores(scoresArray);
        } else {
          setScores([]);
        }
        setLoading(false);
        setFirebaseError(null);
      },
      (error) => {
        console.error('Lỗi kết nối Firebase:', error);
        setFirebaseError('Không thể kết nối đến Firebase. Vui lòng kiểm tra kết nối mạng.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isAuthenticated, isOnline]);

  // Hiển thị màn hình đăng nhập nếu chưa đăng nhập
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onLogout={handleLogout} isOnline={isOnline} />
      
      {/* Thông báo mất kết nối */}
      {!isOnline && (
        <div className="bg-red-500/20 border-b border-red-500/30 px-4 py-3">
          <div className="container mx-auto max-w-7xl flex items-center gap-3 text-red-300">
            <i className="fas fa-wifi-slash"></i>
            <span className="text-sm font-medium">
              Mất kết nối internet. Đang chờ kết nối lại...
            </span>
          </div>
        </div>
      )}

      {/* Thông báo lỗi Firebase */}
      {firebaseError && isOnline && (
        <div className="bg-yellow-500/20 border-b border-yellow-500/30 px-4 py-3">
          <div className="container mx-auto max-w-7xl flex items-center gap-3 text-yellow-300">
            <i className="fas fa-exclamation-triangle"></i>
            <span className="text-sm font-medium">{firebaseError}</span>
          </div>
        </div>
      )}
      
      <div className="container mx-auto px-4 py-8 max-w-7xl flex-1">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <i className="fas fa-bullseye text-5xl"></i>
            Điểm bắn súng
          </h1>
          <p className="text-gray-300 text-lg">
            Tổng số lượt bắn: <span className="text-blue-400 font-semibold">{scores.length}</span>
          </p>
        </div>

        {/* Scores List */}
        {scores.length === 0 ? (
          <div className="glass-effect rounded-2xl p-12 text-center">
            <div className="mb-4">
              <i className="fas fa-bullseye text-6xl text-gray-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Chưa có điểm bắn nào
            </h3>
            <p className="text-gray-300">
              Đang chờ dữ liệu từ thiết bị IoT...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scores.map((score) => (
              <ScoreCard key={score.id} score={score} />
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
