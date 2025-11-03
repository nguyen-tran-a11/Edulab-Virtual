function Features() {
  try {
    const features = [
      {
        icon: 'microscope',
        title: 'Phòng thí nghiệm ảo 3D',
        description: 'Thực hành thí nghiệm an toàn với mô phỏng 3D chân thực, tương tác trực tiếp với thiết bị và quan sát kết quả'
      },
      {
        icon: 'bot',
        title: 'AI Chatbot thông minh',
        description: 'Trợ lý AI hỗ trợ 24/7, phân tích hình ảnh, giải đáp thắc mắc, giải bài tập và đưa ra lộ trình học tập cá nhân hóa'
      },
      {
        icon: 'chart-line',
        title: 'Theo dõi tiến độ',
        description: 'Hệ thống theo dõi chi tiết quá trình học tập, thống kê tiến độ từng môn, động viên tinh thần học tập'
      },
      {
        icon: 'file-text',
        title: 'Bài tập phong phú',
        description: 'Ngân hàng 5000+ bài tập từ cơ bản đến nâng cao, tự động chấm điểm và giải thích chi tiết'
      },
      {
        icon: 'message-circle',
        title: 'Cộng đồng học tập',
        description: 'Diễn đàn thảo luận sôi nổi, chia sẻ hình ảnh, video, kinh nghiệm và giải đáp lẫn nhau giữa các bạn học sinh'
      },
      {
        icon: 'shield-check',
        title: 'Kiểm duyệt nội dung',
        description: 'Hệ thống AI tự động kiểm duyệt nội dung, đảm bảo môi trường học tập lành mạnh và an toàn'
      }
    ];

    return (
      <section 
        id="features" 
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
        data-name="features" 
        data-file="components/Features.js"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Tính năng nổi bật</h2>
          <p className="text-center text-[var(--text-secondary)] mb-12 text-lg">
            Công nghệ hiện đại giúp học tập hiệu quả hơn
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center mb-4">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-[var(--text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}