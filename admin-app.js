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

function AdminPanel() {
  const [user, setUser] = React.useState(null);
  const [pendingPosts, setPendingPosts] = React.useState([]);

  React.useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('edulab_user') || 'null');
    if (!userData || userData.role !== 'admin') {
      window.location.href = 'index.html';
      return;
    }
    setUser(userData);
    loadPendingPosts();
  }, []);

  const loadPendingPosts = async () => {
    try {
      const result = await trickleListObjects('community_post', 100, true);
      const pending = result.items ? result.items.filter(item => item.objectData.status === 'pending') : [];
      setPendingPosts(pending);
    } catch (error) {
      console.error('Load pending posts error:', error);
      setPendingPosts([]);
    }
  };

  const handleApprove = async (postId) => {
    try {
      const post = pendingPosts.find(p => p.objectId === postId);
      await trickleUpdateObject('community_post', postId, { ...post.objectData, status: 'approved' });
      loadPendingPosts();
    } catch (error) {
      alert('Có lỗi xảy ra');
    }
  };

  const handleReject = async (postId) => {
    try {
      const post = pendingPosts.find(p => p.objectId === postId);
      await trickleUpdateObject('community_post', postId, { ...post.objectData, status: 'rejected' });
      loadPendingPosts();
    } catch (error) {
      alert('Có lỗi xảy ra');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Kiểm duyệt nội dung</h1>
          <a href="index.html" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Về trang chủ</a>
        </div>

        {pendingPosts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-600 text-lg">Không có bài viết nào cần kiểm duyệt</p>
          </div>
        ) : (
          <div className="space-y-6">
            {pendingPosts.map((post, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start space-x-4 mb-4">
                  <img src={post.objectData.userAvatar} className="w-12 h-12 rounded-full" />
                  <div className="flex-1">
                    <div className="font-bold">{post.objectData.userName}</div>
                    <div className="text-sm text-gray-500">{new Date(post.objectData.createdAt).toLocaleString('vi-VN')}</div>
                  </div>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Chờ duyệt</span>
                </div>
                <p className="mb-4">{post.objectData.content}</p>
                {post.objectData.mediaUrl && post.objectData.mediaType === 'image' && (
                  <img src={post.objectData.mediaUrl} className="w-full max-h-96 object-contain rounded-lg mb-4" />
                )}
                {post.objectData.mediaUrl && post.objectData.mediaType === 'video' && (
                  <video src={post.objectData.mediaUrl} controls className="w-full rounded-lg mb-4" />
                )}
                <div className="flex space-x-4">
                  <button onClick={() => handleApprove(post.objectId)}
                    className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Phê duyệt
                  </button>
                  <button onClick={() => handleReject(post.objectId)}
                    className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Từ chối
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><AdminPanel /></ErrorBoundary>);