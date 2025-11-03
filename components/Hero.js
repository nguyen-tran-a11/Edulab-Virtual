function Hero() {
  try {
    return (
      <section 
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50"
        data-name="hero" 
        data-file="components/Hero.js"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Học tập <span className="text-gradient">thông minh</span> với<br/>Phòng thí nghiệm ảo & AI
            </h1>
            <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto">
              Nền tảng học Toán, Lý, Hóa, Sinh cho học sinh lớp 10-12 với phòng thí nghiệm 3D và chatbot AI hỗ trợ 24/7
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <a href="register.html" className="btn-primary text-lg text-center">Bắt đầu học miễn phí</a>
              <a href="lab.html" className="btn-secondary text-lg text-center">Khám phá phòng Lab</a>
            </div>
            
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--primary-color)]">50+</div>
                <div className="text-[var(--text-secondary)]">Thí nghiệm ảo</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--primary-color)]">5000+</div>
                <div className="text-[var(--text-secondary)]">Bài tập</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--primary-color)]">24/7</div>
                <div className="text-[var(--text-secondary)]">Hỗ trợ AI</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}