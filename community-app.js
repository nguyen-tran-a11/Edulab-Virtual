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

function CommunityPage() {
  const [user, setUser] = React.useState(null);
  const [posts, setPosts] = React.useState([]);
  const [newPost, setNewPost] = React.useState({ content: '', mediaFiles: [], subject: 'Tất cả' });
  const [selectedSubject, setSelectedSubject] = React.useState('Tất cả');
  const [showComments, setShowComments] = React.useState({});
  const [commentText, setCommentText] = React.useState({});
  const [replyText, setReplyText] = React.useState({});
  const [showReply, setShowReply] = React.useState({});


  React.useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('edulab_user') || 'null');
    if (!userData) {
      window.location.href = 'login.html';
      return;
    }
    setUser(userData);
    loadPosts();
  }, [selectedSubject]);

  const loadPosts = async () => {
    try {
      const result = await trickleListObjects('community_post', 50, true);
      let filtered = result.items ? result.items.filter(item => item.objectData.status === 'approved') : [];
      if (selectedSubject !== 'Tất cả') {
        filtered = filtered.filter(item => item.objectData.subject === selectedSubject);
      }
      setPosts(filtered);
    } catch (error) {
      console.error('Load posts error:', error);
      setPosts([]);
    }
  };

  const handleLike = async (postId) => {
    try {
      const post = posts.find(p => p.objectId === postId);
      const likes = post.objectData.likes || [];
      const userId = user.email.replace(/[@.]/g, '_');
      const hasLiked = likes.includes(userId);
      
      const newLikes = hasLiked 
        ? likes.filter(id => id !== userId)
        : [...likes, userId];
      
      await trickleUpdateObject('community_post', postId, {
        ...post.objectData,
        likes: newLikes
      });
      
      loadPosts();
    } catch (error) {
      console.error('Like error:', error);
    }
  };

  const handleComment = async (postId) => {
    const text = commentText[postId];
    if (!text || !text.trim()) return;
    
    try {
      await trickleCreateObject(`comment:${postId}`, {
        postId: postId,
        userId: user.email.replace(/[@.]/g, '_'),
        userName: user.name,
        userAvatar: user.avatar || 'https://ui-avatars.com/api/?name=' + user.name,
        content: text,
        createdAt: new Date().toISOString()
      });
      
      setCommentText({...commentText, [postId]: ''});
      loadPosts();
    } catch (error) {
      console.error('Comment error:', error);
    }
  };

  const handleReply = async (postId, commentId) => {
    const text = replyText[commentId];
    if (!text || !text.trim()) return;
    
    try {
      await trickleCreateObject(`reply:${commentId}`, {
        commentId: commentId,
        postId: postId,
        userId: user.email.replace(/[@.]/g, '_'),
        userName: user.name,
        userAvatar: user.avatar || 'https://ui-avatars.com/api/?name=' + user.name,
        content: text,
        createdAt: new Date().toISOString()
      });
      
      setReplyText({...replyText, [commentId]: ''});
      setShowReply({...showReply, [commentId]: false});
      loadPosts();
    } catch (error) {
      console.error('Reply error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.content.trim()) return;

    let modResult = { flagged: false, reason: '' };
    
    if (user.role !== 'admin') {
      modResult = await moderateContent(newPost.content);
    }
    
    try {
      const mediaData = newPost.mediaFiles.map(m => ({ url: m.url, type: m.type }));
      
      await trickleCreateObject('community_post', {
        userId: user.email.replace(/[@.]/g, '_'),
        userName: user.name,
        userAvatar: user.avatar || 'https://ui-avatars.com/api/?name=' + user.name,
        content: newPost.content,
        media: JSON.stringify(mediaData),
        subject: newPost.subject,
        status: modResult.flagged ? 'pending' : 'approved',
        flagged: modResult.flagged,
        likes: [],
        createdAt: new Date().toISOString()
      });
      
      if (modResult.flagged) {
        alert('Bài viết của bạn đang chờ admin kiểm duyệt: ' + modResult.reason);
      } else {
        alert('Đăng bài thành công!');
      }
      
      setNewPost({ content: '', mediaFiles: [], subject: 'Tất cả' });
      loadPosts();
    } catch (error) {
      console.error('Post creation error:', error);
      alert('Có lỗi xảy ra');
    }
  };

  if (!user) return null;

  const subjects = ['Tất cả', 'Vật lý', 'Hóa học', 'Sinh học', 'Toán học'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-8">Cộng đồng học tập</h1>

          <div className="bg-white rounded-xl shadow-md mb-4">
            <div className="p-4">
              <form onSubmit={handleSubmit}>
                <div className="flex items-start space-x-3 mb-3">
                  <img src={user.avatar || 'https://ui-avatars.com/api/?name=' + user.name} 
                       className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <textarea
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder={`${user.name} ơi, bạn đang nghĩ gì thế?`}
                      rows="2"
                      required
                    />
                  </div>
                </div>
                
                {newPost.mediaFiles.length > 0 && (
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    {newPost.mediaFiles.map((media, idx) => (
                      <div key={idx} className="relative">
                        {media.type === 'image' ? (
                          <img src={media.url} className="w-full h-32 object-cover rounded-lg" />
                        ) : (
                          <video src={media.url} className="w-full h-32 object-cover rounded-lg" />
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const updated = newPost.mediaFiles.filter((_, i) => i !== idx);
                            setNewPost({...newPost, mediaFiles: updated});
                          }}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <div className="icon-x text-sm"></div>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center space-x-2">
                    <MediaUpload 
                      onMediaSelect={(files) => setNewPost({...newPost, mediaFiles: files})}
                      multiple={true}
                    />
                    <select value={newPost.subject} onChange={(e) => setNewPost({...newPost, subject: e.target.value})}
                      className="px-3 py-2 text-sm border-0 bg-transparent text-gray-700 font-medium hover:bg-gray-100 rounded-lg">
                      {subjects.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <button type="submit" 
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
                    Đăng
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="flex space-x-2 mb-4 overflow-x-auto pb-2">
            {subjects.map(s => (
              <button key={s} onClick={() => setSelectedSubject(s)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedSubject === s 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}>
                {s}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {posts.map((post, idx) => (
              <PostItem
                key={idx}
                post={post}
                user={user}
                onLike={handleLike}
                onComment={handleComment}
                onReply={handleReply}
                commentText={commentText}
                setCommentText={setCommentText}
                replyText={replyText}
                setReplyText={setReplyText}
                showComments={showComments}
                setShowComments={setShowComments}
                showReply={showReply}
                setShowReply={setShowReply}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><CommunityPage /></ErrorBoundary>);