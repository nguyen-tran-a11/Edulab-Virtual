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
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-yellow-600 text-white rounded-lg">Tải lại</button>
      </div></div>;
    }
    return this.props.children;
  }
}

const mathData = {
  subject: 'Toán học',
  icon: 'calculator',
  color: '#fbbf24',
  grades: [
    {
      grade: 10,
      title: 'Đại Số Và Hình Học Cơ Bản',
      modules: [
        { title: 'Hàm Số Và Đồ Thị', lessons: 10, experiments: 0 },
        { title: 'Phương Trình Và Bất Phương Trình', lessons: 12, experiments: 0 },
        { title: 'Lượng Giác Cơ Bản', lessons: 10, experiments: 0 },
        { title: 'Vector Và Tọa Độ', lessons: 8, experiments: 0 },
        { title: 'Hình Học Phẳng', lessons: 10, experiments: 0 },
        { title: 'Thống Kê Mô Tả', lessons: 6, experiments: 0 }
      ]
    },
    {
      grade: 11,
      title: 'Giải Tích Và Hình Học Nâng Cao',
      modules: [
        { title: 'Giới Hạn Và Liên Tục', lessons: 8, experiments: 0 },
        { title: 'Đạo Hàm', lessons: 10, experiments: 0 },
        { title: 'Ứng Dụng Đạo Hàm', lessons: 8, experiments: 0 },
        { title: 'Lượng Giác Nâng Cao', lessons: 10, experiments: 0 },
        { title: 'Dãy Số Và Cấp Số', lessons: 8, experiments: 0 },
        { title: 'Xác Suất', lessons: 8, experiments: 0 }
      ]
    },
    {
      grade: 12,
      title: 'Tích Phân, Hình Học Không Gian Và Tổ Hợp',
      modules: [
        { title: 'Nguyên Hàm', lessons: 8, experiments: 0 },
        { title: 'Tích Phân', lessons: 10, experiments: 0 },
        { title: 'Ứng Dụng Tích Phân', lessons: 8, experiments: 0 },
        { title: 'Số Phức', lessons: 6, experiments: 0 },
        { title: 'Tổ Hợp Và Xác Suất', lessons: 10, experiments: 0 },
        { title: 'Hình Học Không Gian', lessons: 14, experiments: 0 }
      ]
    }
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SubjectLayout data={mathData} />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);