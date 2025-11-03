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
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-orange-600 text-white rounded-lg">Tải lại</button>
      </div></div>;
    }
    return this.props.children;
  }
}

const chemistryData = {
  subject: 'Hóa học',
  icon: 'flask-conical',
  color: '#f97316',
  grades: [
    {
      grade: 10,
      title: 'Cơ Sở Hóa Học',
      modules: [
        { title: 'Cấu Tạo Nguyên Tử', lessons: 8, experiments: 2 },
        { title: 'Bảng Tuần Hoàn', lessons: 6, experiments: 1 },
        { title: 'Liên Kết Hóa Học', lessons: 10, experiments: 2 },
        { title: 'Phản Ứng Hóa Học', lessons: 8, experiments: 3 },
        { title: 'Dung Dịch Và Nồng Độ', lessons: 7, experiments: 2 },
        { title: 'Axit, Bazơ, Muối', lessons: 9, experiments: 2 }
      ]
    },
    {
      grade: 11,
      title: 'Hóa Học Vô Cơ Và Điện Hóa',
      modules: [
        { title: 'Điện Hóa Học', lessons: 10, experiments: 3 },
        { title: 'Kim Loại Và Hợp Chất', lessons: 12, experiments: 3 },
        { title: 'Phi Kim Và Hợp Chất', lessons: 10, experiments: 3 },
        { title: 'Halogen', lessons: 6, experiments: 2 },
        { title: 'Lưu Huỳnh Và Nitơ', lessons: 8, experiments: 2 },
        { title: 'Hidrocacbon', lessons: 10, experiments: 2 }
      ]
    },
    {
      grade: 12,
      title: 'Hóa Hữu Cơ Và Polyme',
      modules: [
        { title: 'Dẫn Xuất Hidrocacbon', lessons: 12, experiments: 3 },
        { title: 'Rượu Và Phenol', lessons: 8, experiments: 2 },
        { title: 'Andehit Và Xeton', lessons: 6, experiments: 2 },
        { title: 'Axit Cacboxylic', lessons: 8, experiments: 2 },
        { title: 'Este Và Lipit', lessons: 10, experiments: 3 },
        { title: 'Polyme Và Vật Liệu', lessons: 10, experiments: 2 },
        { title: 'Hóa Học Môi Trường', lessons: 6, experiments: 1 }
      ]
    }
  ]
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SubjectLayout data={chemistryData} />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);