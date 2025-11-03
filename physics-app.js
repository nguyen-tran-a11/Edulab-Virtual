class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="min-h-screen flex items-center justify-center">
        <div className="text-center"><h1 className="text-2xl font-bold mb-4">Đã xảy ra lỗi</h1>
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-lg">Tải lại</button></div></div>;
    }
    return this.props.children;
  }
}

const physicsData = {
  subject: 'Vật lý',
  icon: 'atom',
  color: '#3b82f6',
  grades: [
    {
      grade: 10,
      title: 'Cơ Sở Cơ Học',
      modules: [
        { title: 'Giới thiệu Vật lý', lessons: 5, experiments: 0 },
        { title: 'Mô Tả Chuyển Động', lessons: 8, experiments: 2 },
        { title: 'Chuyển Động Biến Đổi', lessons: 10, experiments: 2 },
        { title: 'Định Luật Newton Và Lực', lessons: 12, experiments: 3 },
        { title: 'Mômen Và Cân Bằng', lessons: 6, experiments: 1 },
        { title: 'Năng Lượng', lessons: 8, experiments: 2 }
      ]
    },
    {
      grade: 11,
      title: 'Dao Động, Sóng Và Điện Học',
      modules: [
        { title: 'Dao Động', lessons: 10, experiments: 2 },
        { title: 'Sóng', lessons: 12, experiments: 3 },
        { title: 'Trường Điện', lessons: 8, experiments: 2 },
        { title: 'Dòng Điện', lessons: 10, experiments: 3 },
        { title: 'Trường Từ', lessons: 8, experiments: 2 },
        { title: 'Quang Học', lessons: 12, experiments: 3 }
      ]
    },
    {
      grade: 12,
      title: 'Nhiệt Học, Từ Học Và Vật Lý Hiện Đại',
      modules: [
        { title: 'Nhiệt Học', lessons: 10, experiments: 2 },
        { title: 'Trường Từ Nâng Cao', lessons: 8, experiments: 2 },
        { title: 'Dòng Điện Xoay Chiều', lessons: 10, experiments: 3 },
        { title: 'Điện Từ Học', lessons: 8, experiments: 2 },
        { title: 'Quang Học Sóng', lessons: 10, experiments: 3 },
        { title: 'Vật Lý Lượng Tử', lessons: 12, experiments: 2 },
        { title: 'Vật Lý Hạt Nhân', lessons: 10, experiments: 2 }
      ]
    }
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SubjectLayout data={physicsData} />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);