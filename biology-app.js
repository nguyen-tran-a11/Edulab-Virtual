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
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-green-600 text-white rounded-lg">Tải lại</button>
      </div></div>;
    }
    return this.props.children;
  }
}

const biologyData = {
  subject: 'Sinh học',
  icon: 'leaf',
  color: '#10b981',
  grades: [
    {
      grade: 10,
      title: 'Nền Tảng Sinh Học',
      modules: [
        { title: 'Giới Thiệu Sinh Học', lessons: 4, experiments: 0 },
        { title: 'Sinh Học Và Phát Triển Bền Vững', lessons: 3, experiments: 0 },
        { title: 'Phương Pháp Nghiên Cứu', lessons: 5, experiments: 1 },
        { title: 'Cấp Độ Tổ Chức Sự Sống', lessons: 6, experiments: 0 },
        { title: 'Sinh Học Tế Bào', lessons: 12, experiments: 2 },
        { title: 'Vi Sinh Vật Và Virus', lessons: 8, experiments: 1 }
      ]
    },
    {
      grade: 11,
      title: 'Sinh Lý Học Và Di Truyền',
      modules: [
        { title: 'Sinh Lý Học Cơ Thể', lessons: 14, experiments: 2 },
        { title: 'Trao Đổi Chất Và Năng Lượng', lessons: 8, experiments: 1 },
        { title: 'Cảm Ứng Và Sinh Trưởng', lessons: 6, experiments: 1 },
        { title: 'Di Truyền Phân Tử', lessons: 10, experiments: 0 },
        { title: 'Di Truyền Nhiễm Sắc Thể', lessons: 8, experiments: 1 },
        { title: 'Di Truyền Quần Thể', lessons: 6, experiments: 0 }
      ]
    },
    {
      grade: 12,
      title: 'Tiến Hóa Và Sinh Thái',
      modules: [
        { title: 'Bằng Chứng Tiến Hóa', lessons: 6, experiments: 0 },
        { title: 'Chọn Lọc Tự Nhiên', lessons: 8, experiments: 1 },
        { title: 'Hình Thành Loài Mới', lessons: 6, experiments: 0 },
        { title: 'Yếu Tố Sinh Thái', lessons: 8, experiments: 1 },
        { title: 'Quần Thể Và Quần Xã', lessons: 10, experiments: 1 },
        { title: 'Hệ Sinh Thái Và Bảo Tồn', lessons: 12, experiments: 2 }
      ]
    }
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SubjectLayout data={biologyData} />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);