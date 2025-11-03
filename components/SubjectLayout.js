function SubjectLayout({ data }) {
  try {
    const [selectedGrade, setSelectedGrade] = React.useState(10);

    const currentGradeData = data.grades.find(g => g.grade === selectedGrade);

    return (
      <div className="pt-20 pb-16" data-name="subject-layout" data-file="components/SubjectLayout.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-4">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center" style={{ backgroundColor: data.color }}>
                <div className={`icon-${data.icon} text-3xl text-white`}></div>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{ color: data.color }}>{data.subject}</h1>
            <p className="text-xl text-gray-600">Chọn khối lớp để bắt đầu học tập</p>
          </div>

          <div className="flex justify-center space-x-4 mb-12">
            {data.grades.map((g) => (
              <button
                key={g.grade}
                onClick={() => setSelectedGrade(g.grade)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedGrade === g.grade
                    ? 'text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                style={selectedGrade === g.grade ? { backgroundColor: data.color } : {}}
              >
                Lớp {g.grade}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6">{currentGradeData.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentGradeData.modules.map((module, idx) => (
                <div key={idx} className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-md transition-all cursor-pointer hover:border-gray-300">
                  <h3 className="text-lg font-bold mb-3">{module.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <div className="icon-book-open text-lg"></div>
                      <span>{module.lessons} bài</span>
                    </div>
                    {module.experiments > 0 && (
                      <div className="flex items-center space-x-1">
                        <div className="icon-flask-conical text-lg"></div>
                        <span>{module.experiments} TN</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SubjectLayout component error:', error);
    return null;
  }
}
