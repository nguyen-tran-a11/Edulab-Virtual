function Header() {
  try {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${
          isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
        data-name="header" 
        data-file="components/Header.js"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="index.html" className="flex items-center space-x-2 hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                <div className="icon-flask-conical text-xl text-white"></div>
              </div>
              <span className="text-2xl font-bold text-gradient">EduLab Virtual</span>
            </a>
            
            <nav className="hidden md:flex space-x-6">
              <a href="#subjects" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Môn học</a>
              <a href="lab.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Phòng Lab</a>
              <a href="chatbot.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">AI Chatbot</a>
              <a href="progress.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Tiến độ</a>
              <a href="community.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Cộng đồng</a>
              <a href="teacher-tribute.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors flex items-center space-x-1">
                <div className="icon-heart text-base text-pink-500"></div>
                <span>Tri ân</span>
              </a>
              {(() => {
                const user = JSON.parse(localStorage.getItem('edulab_user') || 'null');
                if (user && user.role === 'admin') {
                  return (
                    <a href="admin.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors flex items-center space-x-1">
                      <div className="icon-shield text-base text-red-500"></div>
                      <span>Admin</span>
                    </a>
                  );
                }
                return null;
              })()}
            </nav>
            
            <div className="flex items-center space-x-4">
              {(() => {
                const user = JSON.parse(localStorage.getItem('edulab_user') || 'null');
                if (user) {
                  return (
                    <a href="profile.html" className="flex items-center space-x-2 hover:opacity-80">
                      <img src={user.avatar || 'https://ui-avatars.com/api/?name=' + user.name} 
                           className="w-8 h-8 rounded-full" alt="Avatar" />
                      <span className="font-medium">{user.name}</span>
                    </a>
                  );
                } else {
                  return (
                    <>
                      <a href="login.html" className="text-[var(--primary-color)] font-medium hover:opacity-80">Đăng nhập</a>
                      <a href="register.html" className="btn-primary">Đăng ký</a>
                    </>
                  );
                }
              })()}
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}