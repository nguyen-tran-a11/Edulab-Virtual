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

function AIChatbot() {
  const [messages, setMessages] = React.useState([
    { role: 'ai', content: 'Xin chào! Tôi là trợ lý AI của EduLab Virtual. Tôi có thể giúp bạn giải bài tập, phân tích hình ảnh, giải thích khái niệm, hoặc hướng dẫn thí nghiệm. Bạn cần hỗ trợ gì?' }
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const [uploadedImage, setUploadedImage] = React.useState(null);
  const fileInputRef = React.useRef(null);
  const cameraInputRef = React.useRef(null);

  const quickQuestions = [
    'Giải phương trình bậc 2',
    'Giải thích định luật Newton',
    'Hướng dẫn thí nghiệm chuẩn độ',
    'Cấu trúc tế bào thực vật'
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setUploadedImage(e.target.result);
    reader.readAsDataURL(file);
  };

  const streamText = async (text, callback) => {
    const words = text.split(' ');
    let current = '';
    for (let i = 0; i < words.length; i++) {
      current += (i > 0 ? ' ' : '') + words[i];
      callback(current);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !uploadedImage) return;
    
    const userMessage = { role: 'user', content: input, image: uploadedImage };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    const currentImage = uploadedImage;
    setInput('');
    setUploadedImage(null);
    setIsTyping(true);

    try {
      let systemPrompt = 'Bạn là trợ lý giáo dục AI cho học sinh cấp 3, chuyên về Toán, Lý, Hóa, Sinh. Hãy giải thích rõ ràng, dễ hiểu.';
      let userPrompt = currentInput;
      
      if (currentImage) {
        systemPrompt += '\n\nNgười dùng đã gửi một hình ảnh. Hãy phân tích hình ảnh và trả lời câu hỏi liên quan đến nó.';
        userPrompt = `Hình ảnh: [Đã tải lên]\nCâu hỏi: ${currentInput || 'Hãy phân tích hình ảnh này'}`;
      }
      
      const response = await invokeAIAgent(systemPrompt, userPrompt);
      
      setMessages(prev => [...prev, { role: 'ai', content: '' }]);
      await streamText(response, (text) => {
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'ai', content: text };
          return newMessages;
        });
      });
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.' }]);
    }
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-20 pb-6 h-screen flex flex-col">
        <div className="max-w-4xl mx-auto w-full px-4 flex-1 flex flex-col">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center">
                <div className="icon-bot text-2xl text-white"></div>
              </div>
            </div>
            <h1 className="text-3xl font-bold">AI Chatbot Học Tập</h1>
            <p className="text-gray-600">Hỗ trợ 24/7 cho mọi câu hỏi của bạn</p>
          </div>

          <div className="flex-1 bg-white rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-lg p-4 ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    {msg.image && (
                      <img src={msg.image} className="max-w-full rounded-lg mb-2" />
                    )}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {messages.length === 1 && (
              <div className="px-6 pb-4">
                <p className="text-sm text-gray-600 mb-2">Câu hỏi gợi ý:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInput(q)}
                      className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 border-t">
              {uploadedImage && (
                <div className="mb-3 relative inline-block">
                  <img src={uploadedImage} className="h-20 rounded-lg" />
                  <button onClick={() => setUploadedImage(null)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1">
                    <div className="icon-x text-sm"></div>
                  </button>
                </div>
              )}
              <div className="flex space-x-2">
                <button onClick={() => fileInputRef.current.click()}
                  className="px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200">
                  <div className="icon-image text-xl text-gray-600"></div>
                </button>
                <button onClick={() => cameraInputRef.current.click()}
                  className="px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200">
                  <div className="icon-camera text-xl text-gray-600"></div>
                </button>
                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                <input ref={cameraInputRef} type="file" className="hidden" accept="image/*" capture="environment" onChange={handleImageUpload} />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Nhập câu hỏi hoặc tải ảnh..."
                  className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  onClick={handleSend}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                >
                  <div className="icon-send text-xl"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return <AIChatbot />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);