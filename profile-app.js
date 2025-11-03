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

function ProfilePage() {
  const [user, setUser] = React.useState(null);
  const [editing, setEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: '', avatar: '' });
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('edulab_user') || 'null');
    if (!userData) {
      window.location.href = 'login.html';
      return;
    }
    setUser(userData);
    setFormData({ name: userData.name, avatar: userData.avatar || '' });
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setFormData({...formData, avatar: e.target.result});
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      const result = await trickleListObjects('user', 100, true);
      const users = result.items || [];
      const userObj = users.find(u => u.objectData.email === user.email);
      
      if (!userObj) {
        alert('Không tìm thấy người dùng');
        return;
      }
      
      await trickleUpdateObject('user', userObj.objectId, { 
        ...userObj.objectData, 
        name: formData.name, 
        avatar: formData.avatar 
      });
      
      const updatedUser = { ...user, name: formData.name, avatar: formData.avatar };
      localStorage.setItem('edulab_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setEditing(false);
      alert('Cập nhật thành công!');
    } catch (error) {
      console.error('Profile update error:', error);
      alert('Có lỗi xảy ra');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('edulab_user');
    window.location.href = 'index.html';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12">Tài khoản của tôi</h1>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex flex-col items-center mb-8">
              <img src={formData.avatar || 'https://ui-avatars.com/api/?name=' + formData.name} 
                   className="w-32 h-32 rounded-full mb-4" />
              {editing && (
                <button onClick={() => fileInputRef.current.click()}
                  className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                  Đổi avatar
                </button>
              )}
              <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Họ tên</label>
                {editing ? (
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg" />
                ) : (
                  <p className="text-lg">{user.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <p className="text-lg">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Vai trò</label>
                <p className="text-lg capitalize">{user.role}</p>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              {editing ? (
                <>
                  <button onClick={() => setEditing(false)} className="px-6 py-2 border rounded-lg">Hủy</button>
                  <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Lưu</button>
                </>
              ) : (
                <>
                  <button onClick={handleLogout} className="px-6 py-2 bg-red-600 text-white rounded-lg">Đăng xuất</button>
                  <button onClick={() => setEditing(true)} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Chỉnh sửa</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><ProfilePage /></ErrorBoundary>);
