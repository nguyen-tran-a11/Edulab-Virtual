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
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-pink-600 text-white rounded-lg">Tải lại</button>
      </div>;
    }
    return this.props.children;
  }
}

function TeacherTribute() {
  const [tributes, setTributes] = React.useState([]);
  const [showUploadForm, setShowUploadForm] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    content: '',
    author: '',
    type: 'text',
    mediaUrl: '',
    mediaFile: null
  });
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [isUploading, setIsUploading] = React.useState(false);

  React.useEffect(() => {
    loadTributes();
  }, []);

  const loadTributes = async () => {
    try {
      const result = await trickleListObjects('tribute', 50, true);
      setTributes(result.items || []);
    } catch (error) {
      console.error('Load tributes error:', error);
      setTributes([]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (formData.type === 'image' && !file.type.startsWith('image/')) {
        alert('Vui lòng chọn file hình ảnh');
        return;
      }
      if (formData.type === 'video' && !file.type.startsWith('video/')) {
        alert('Vui lòng chọn file video');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData({...formData, mediaFile: file, mediaUrl: e.target.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if ((formData.type === 'image' || formData.type === 'video') && !formData.mediaUrl) {
      alert('Vui lòng upload file hoặc nhập URL');
      return;
    }
    
    try {
      const tributeData = {
        title: formData.title,
        content: formData.content,
        author: formData.author,
        type: formData.type,
        mediaUrl: formData.mediaUrl || ''
      };
      
      await trickleCreateObject('tribute', tributeData);
      alert('Đã gửi lời tri ân thành công!');
      setFormData({ title: '', content: '', author: '', type: 'text', mediaUrl: '', mediaFile: null });
      setShowUploadForm(false);
      loadTributes();
    } catch (error) {
      console.error('Tribute creation error:', error);
      alert('Có lỗi xảy ra, vui lòng thử lại');
    }
  };

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 left-4">
        <a href="index.html" className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all">
          <div className="icon-arrow-left text-lg text-pink-600"></div>
          <span className="font-medium text-gray-700">Về trang chủ</span>
        </a>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
              <div className="icon-heart text-4xl text-white"></div>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600 mb-4">
            Tri ân Thầy cô
          </h1>
          <p className="text-xl text-gray-700 mb-2">Nhân ngày Nhà giáo Việt Nam 20/11</p>
          <p className="text-gray-600 italic">"Uống nước nhớ nguồn, Ăn quả nhớ kẻ trồng cây"</p>
        </div>


        <div className="mb-8 text-center">
          <button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-xl"></div>
              <span>Gửi lời tri ân</span>
            </div>
          </button>
        </div>

        {showUploadForm && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Chia sẻ lời tri ân của bạn</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tiêu đề</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                  placeholder="Cảm ơn thầy cô..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Loại nội dung</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="text"
                      checked={formData.type === 'text'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="mr-2"
                    />
                    <span>Văn bản</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="image"
                      checked={formData.type === 'image'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="mr-2"
                    />
                    <span>Hình ảnh</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="video"
                      checked={formData.type === 'video'}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="mr-2"
                    />
                    <span>Video</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nội dung</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 h-32"
                  placeholder="Chia sẻ kỷ niệm, lời cảm ơn đến thầy cô..."
                  required
                ></textarea>
              </div>

              {(formData.type === 'image' || formData.type === 'video') && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload {formData.type === 'image' ? 'Hình ảnh' : 'Video'} từ máy
                    </label>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <div className="icon-upload text-3xl text-gray-400 mb-2"></div>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">Click để chọn file</span>
                          </p>
                          <p className="text-xs text-gray-500">
                            {formData.type === 'image' ? 'PNG, JPG, GIF (MAX. 10MB)' : 'MP4, MOV, AVI (MAX. 50MB)'}
                          </p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          accept={formData.type === 'image' ? 'image/*' : 'video/*'}
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                  </div>

                  {formData.mediaUrl && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Xem trước</label>
                      {formData.type === 'image' ? (
                        <img src={formData.mediaUrl} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                      ) : (
                        <video src={formData.mediaUrl} controls className="w-full rounded-lg" />
                      )}
                    </div>
                  )}

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">hoặc</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nhập URL {formData.type === 'image' ? 'hình ảnh' : 'video'}
                    </label>
                    <input
                      type="url"
                      value={formData.mediaFile ? '' : formData.mediaUrl}
                      onChange={(e) => setFormData({...formData, mediaUrl: e.target.value, mediaFile: null})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                      placeholder={`https://example.com/${formData.type === 'image' ? 'image.jpg' : 'video.mp4'}`}
                      disabled={formData.mediaFile !== null}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Hoặc dán link từ YouTube, Imgur, Google Drive, v.v.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tên của bạn</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                  placeholder="Học sinh lớp..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowUploadForm(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                >
                  Gửi lời tri ân
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tributes.map((tribute, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all border-2 border-pink-100">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                  <div className="icon-heart text-xl text-white"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tribute.objectData.title}</h3>
              {tribute.objectData.type === 'image' && tribute.objectData.mediaUrl && (
                <img
                  src={tribute.objectData.mediaUrl}
                  alt={tribute.objectData.title}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
              )}
              {tribute.objectData.type === 'video' && tribute.objectData.mediaUrl && (
                <div className="aspect-video mb-3">
                  <iframe
                    src={tribute.objectData.mediaUrl}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
              <p className="text-gray-600 mb-4 line-clamp-4">{tribute.objectData.content}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500 italic">- {tribute.objectData.author}</span>
                <span className="text-xs text-gray-400">
                  {new Date(tribute.objectData.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>
            </div>
          ))}
        </div>

        {tributes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Chưa có lời tri ân nào. Hãy là người đầu tiên gửi lời cảm ơn đến thầy cô!</p>
          </div>
        )}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><TeacherTribute /></ErrorBoundary>);