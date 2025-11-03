function MediaUpload({ onMediaSelect, multiple = false }) {
  const fileInputRef = React.useRef(null);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const promises = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const type = file.type.startsWith('image/') ? 'image' : 'video';
          resolve({ url: e.target.result, type, file });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(results => {
      onMediaSelect(results);
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => fileInputRef.current.click()}
        className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <div className="icon-image text-xl text-green-600"></div>
        <span className="text-sm text-gray-700 font-medium">Ảnh/Video</span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*,video/*"
        multiple={multiple}
        onChange={handleFileChange}
      />
    </>
  );
}
