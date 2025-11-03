function Footer() {
  try {
    return (
      <footer 
        className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8"
        data-name="footer" 
        data-file="components/Footer.js"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-flask-conical text-xl text-white"></div>
                </div>
                <span className="text-xl font-bold">EduLab Virtual</span>
              </div>
              <p className="text-gray-400">Nền tảng học tập trực tuyến cho học sinh cấp 3</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Môn học</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="physics.html" className="hover:text-white">Vật lý</a></li>
                <li><a href="biology.html" className="hover:text-white">Sinh học</a></li>
                <li><a href="chemistry.html" className="hover:text-white">Hóa học</a></li>
                <li><a href="math.html" className="hover:text-white">Toán học</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Tính năng</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="lab.html" className="hover:text-white">Phòng Lab ảo</a></li>
                <li><a href="chatbot.html" className="hover:text-white">AI Chatbot</a></li>
                <li><a href="teacher-tribute.html" className="hover:text-white">Tri ân Thầy cô</a></li>
                <li><a href="#" className="hover:text-white">Bài giảng</a></li>
                <li><a href="#" className="hover:text-white">Bài tập</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Liên hệ</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: support@edulab.vn</li>
                <li>Hotline: 1900 xxxx</li>
                <li className="flex space-x-4 mt-4">
                  <a href="#" className="hover:text-white"><div className="icon-facebook text-xl"></div></a>
                  <a href="#" className="hover:text-white"><div className="icon-youtube text-xl"></div></a>
                  <a href="#" className="hover:text-white"><div className="icon-twitter text-xl"></div></a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 EduLab Virtual. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}