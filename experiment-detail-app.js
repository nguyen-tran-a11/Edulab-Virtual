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

function ExperimentDetail() {
  const [experiment, setExperiment] = React.useState(null);
  const [currentStep, setCurrentStep] = React.useState(0);

  React.useEffect(() => {
    loadExperiment();
  }, []);

  const loadExperiment = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const expId = urlParams.get('id');
    
    try {
      const exp = await trickleGetObject('lab_experiment', expId);
      setExperiment(exp.objectData);
    } catch (error) {
      console.error('Load experiment error:', error);
    }
  };

  if (!experiment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-20 flex items-center justify-center h-96">
          <p className="text-gray-600">Đang tải thí nghiệm...</p>
        </div>
        <Footer />
      </div>
    );
  }

  const steps = experiment.Steps ? experiment.Steps.split('\n').filter(s => s.trim()) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <a href="lab.html" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
              <div className="icon-arrow-left text-lg"></div>
              <span>Quay lại danh sách</span>
            </a>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h1 className="text-3xl font-bold mb-4">{experiment.Title}</h1>
            <div className="flex items-center space-x-4 text-gray-600 mb-6">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Lớp {experiment.Grade}
              </span>
              <span className="flex items-center space-x-1">
                <div className="icon-clock text-lg"></div>
                <span>{experiment.Duration}</span>
              </span>
            </div>
            <p className="text-gray-700 mb-6">{experiment.Description}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Phòng thí nghiệm 3D</h2>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="icon-flask-conical text-6xl text-blue-600 mb-4"></div>
                  <p className="text-gray-600">Mô phỏng 3D thí nghiệm</p>
                  <p className="text-sm text-gray-500 mt-2">Tương tác với thiết bị ảo</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Các bước thực hiện</h2>
              <div className="space-y-4">
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      currentStep === idx
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        currentStep === idx ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-700'
                      }`}>
                        {idx + 1}
                      </div>
                      <p className="flex-1">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50"
                >
                  Bước trước
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
                >
                  Bước tiếp theo
                </button>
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
root.render(<ErrorBoundary><ExperimentDetail /></ErrorBoundary>);