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
      return <div className="min-h-screen flex items-center justify-center"><div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Đã xảy ra lỗi</h1>
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-lg">Tải lại</button>
      </div></div>;
    }
    return this.props.children;
  }
}

function VirtualLab() {
  const [selectedSubject, setSelectedSubject] = React.useState('physics');
  const [experiments, setExperiments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadExperiments();
  }, [selectedSubject]);

  const loadExperiments = async () => {
    setLoading(true);
    try {
      const result = await trickleListObjects('lab_experiment', 50, true);
      const filtered = result.items ? result.items.filter(item => item.objectData.Subject === selectedSubject) : [];
      setExperiments(filtered);
    } catch (error) {
      console.error('Load experiments error:', error);
      setExperiments([]);
    }
    setLoading(false);
  };

  const subjectColors = {
    physics: '#3b82f6',
    chemistry: '#f97316',
    biology: '#10b981'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <div className="icon-microscope text-3xl text-white"></div>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Phòng thí nghiệm ảo 3D</h1>
            <p className="text-xl text-gray-600">Thực hành thí nghiệm an toàn với mô phỏng tương tác</p>
          </div>

          <div className="flex justify-center space-x-4 mb-12">
            <button
              onClick={() => setSelectedSubject('physics')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedSubject === 'physics' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
              }`}
            >
              Vật lý
            </button>
            <button
              onClick={() => setSelectedSubject('chemistry')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedSubject === 'chemistry' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700'
              }`}
            >
              Hóa học
            </button>
            <button
              onClick={() => setSelectedSubject('biology')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedSubject === 'biology' ? 'bg-green-600 text-white' : 'bg-white text-gray-700'
              }`}
            >
              Sinh học
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Đang tải thí nghiệm...</p>
            </div>
          ) : experiments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Chưa có thí nghiệm nào</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experiments.map((exp, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold">{exp.objectData.Title}</h3>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" 
                         style={{ backgroundColor: subjectColors[selectedSubject] }}>
                      <div className="icon-flask-conical text-lg text-white"></div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center space-x-1">
                      <div className="icon-clock text-base"></div>
                      <span>{exp.objectData.Duration}</span>
                    </span>
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                      Lớp {exp.objectData.Grade}
                    </span>
                  </div>
                  <a
                    href={`experiment-detail.html?id=${exp.objectId}`}
                    className="mt-4 w-full py-2 rounded-lg font-medium text-white transition-all block text-center"
                    style={{ backgroundColor: subjectColors[selectedSubject] }}
                  >
                    Bắt đầu thí nghiệm
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return <VirtualLab />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);
