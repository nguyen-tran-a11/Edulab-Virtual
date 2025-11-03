class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return <div className="min-h-screen flex items-center justify-center">
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-lg">Tải lại</button>
      </div>;
    }
    return this.props.children;
  }
}

const ChartJS = window.Chart;

function ProgressPage() {
  const [user, setUser] = React.useState(null);
  const [progressData, setProgressData] = React.useState([]);
  const chartRef = React.useRef(null);

  React.useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('edulab_user') || 'null');
    if (!userData) {
      window.location.href = 'login.html';
      return;
    }
    setUser(userData);
    loadProgress(userData.email.replace(/[@.]/g, '_'));
  }, []);

  const loadProgress = async (userId) => {
    try {
      const result = await trickleListObjects('progress', 50, true);
      const userProgress = result.items ? result.items.filter(item => item.objectData.userId === userId) : [];
      setProgressData(userProgress);
      if (userProgress.length > 0) {
        renderChart(userProgress);
      }
    } catch (error) {
      console.error('Load progress error:', error);
      setProgressData([]);
    }
  };

  const renderChart = (data) => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext('2d');
    
    new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.objectData.subject),
        datasets: [{
          label: 'Hoàn thành',
          data: data.map(d => (d.objectData.completedLessons / d.objectData.totalLessons * 100)),
          backgroundColor: '#2563eb'
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
  };

  if (!user) return null;

  const subjects = [
    { name: 'Vật lý', color: '#3b82f6', icon: 'atom' },
    { name: 'Hóa học', color: '#f97316', icon: 'flask-conical' },
    { name: 'Sinh học', color: '#10b981', icon: 'leaf' },
    { name: 'Toán học', color: '#fbbf24', icon: 'calculator' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Theo dõi tiến độ học tập</h1>
            <p className="text-xl text-gray-600">Xem chi tiết tiến trình học tập của bạn</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Biểu đồ tiến độ</h2>
              <canvas ref={chartRef}></canvas>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Thống kê tổng quan</h2>
              <div className="space-y-4">
                {subjects.map((subject, idx) => {
                  const progress = progressData.find(p => p.objectData.subject === subject.name);
                  const percent = progress ? (progress.objectData.completedLessons / progress.objectData.totalLessons * 100) : 0;
                  return (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: subject.color }}>
                          <div className={`icon-${subject.icon} text-xl text-white`}></div>
                        </div>
                        <span className="font-medium">{subject.name}</span>
                      </div>
                      <span className="text-lg font-bold" style={{ color: subject.color }}>{percent.toFixed(0)}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ProgressPage /></ErrorBoundary>);