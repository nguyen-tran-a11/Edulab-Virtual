function SubjectCards() {
  try {
    const subjects = [
      {
        name: 'Vật lý',
        icon: 'atom',
        color: 'var(--physics-color)',
        bgColor: 'bg-blue-50',
        description: 'Cơ học, Dao động sóng, Điện từ học, Quang học, Vật lý hiện đại',
        link: 'physics.html'
      },
      {
        name: 'Sinh học',
        icon: 'leaf',
        color: 'var(--biology-color)',
        bgColor: 'bg-green-50',
        description: 'Tế bào, Sinh lý, Di truyền, Tiến hóa, Sinh thái',
        link: 'biology.html'
      },
      {
        name: 'Hóa học',
        icon: 'flask-conical',
        color: 'var(--chemistry-color)',
        bgColor: 'bg-orange-50',
        description: 'Nguyên tử, Liên kết, Phản ứng, Hữu cơ, Polyme',
        link: 'chemistry.html'
      },
      {
        name: 'Toán học',
        icon: 'calculator',
        color: 'var(--math-color)',
        bgColor: 'bg-yellow-50',
        description: 'Hàm số, Phương trình, Lượng giác, Đạo hàm, Tích phân',
        link: 'math.html'
      }
    ];

    return (
      <section 
        id="subjects" 
        className="py-20 px-4 sm:px-6 lg:px-8"
        data-name="subject-cards" 
        data-file="components/SubjectCards.js"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Khám phá các môn học</h2>
          <p className="text-center text-[var(--text-secondary)] mb-12 text-lg">
            Nội dung đầy đủ cho học sinh lớp 10, 11, 12
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <a 
                key={index}
                href={subject.link}
                className={`subject-card ${subject.bgColor} border-2 border-transparent hover:border-[${subject.color}]`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div 
                    className="w-14 h-14 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: subject.color }}
                  >
                    <div className={`icon-${subject.icon} text-2xl text-white`}></div>
                  </div>
                  <div className="icon-arrow-right text-xl" style={{ color: subject.color }}></div>
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: subject.color }}>
                  {subject.name}
                </h3>
                <p className="text-[var(--text-secondary)]">{subject.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('SubjectCards component error:', error);
    return null;
  }
}