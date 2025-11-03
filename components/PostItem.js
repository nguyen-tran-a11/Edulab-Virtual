function PostItem({ post, user, onLike, onComment, onReply, commentText, setCommentText, replyText, setReplyText, showComments, setShowComments, showReply, setShowReply }) {
  const [comments, setComments] = React.useState([]);
  const [replies, setReplies] = React.useState({});

  React.useEffect(() => {
    if (showComments[post.objectId]) {
      loadComments();
    }
  }, [showComments[post.objectId]]);

  const loadComments = async () => {
    try {
      const result = await trickleListObjects(`comment:${post.objectId}`, 50, true);
      setComments(result.items || []);
      
      for (const comment of result.items || []) {
        loadReplies(comment.objectId);
      }
    } catch (error) {
      console.error('Load comments error:', error);
    }
  };

  const loadReplies = async (commentId) => {
    try {
      const result = await trickleListObjects(`reply:${commentId}`, 50, true);
      setReplies(prev => ({...prev, [commentId]: result.items || []}));
    } catch (error) {
      console.error('Load replies error:', error);
    }
  };

  const likes = post.objectData.likes || [];
  const userId = user.email.replace(/[@.]/g, '_');
  const hasLiked = likes.includes(userId);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex items-start space-x-3 mb-3">
          <img src={post.objectData.userAvatar} className="w-10 h-10 rounded-full" />
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{post.objectData.userName}</div>
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <span>{new Date(post.objectData.createdAt).toLocaleString('vi-VN')}</span>
              <span>•</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">{post.objectData.subject}</span>
            </div>
          </div>
        </div>
        <p className="text-gray-800 mb-3 whitespace-pre-wrap">{post.objectData.content}</p>
      </div>
      {post.objectData.media && (() => {
        try {
          const mediaArray = JSON.parse(post.objectData.media);
          if (mediaArray.length === 0) return null;
          
          return (
            <div className={mediaArray.length === 1 ? '' : 'grid grid-cols-2 gap-1'}>
              {mediaArray.map((media, idx) => (
                <div key={idx}>
                  {media.type === 'image' ? (
                    <img src={media.url} className="w-full object-cover" />
                  ) : (
                    <video src={media.url} controls className="w-full" />
                  )}
                </div>
              ))}
            </div>
          );
        } catch (e) {
          return null;
        }
      })()}
      
      <div className="px-4 py-2 border-t border-gray-200">
        {likes.length > 0 && (
          <div className="text-sm text-gray-600 mb-2">{likes.length} lượt thích</div>
        )}
      </div>

      <div className="border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          <button onClick={() => onLike(post.objectId)}
            className={`flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors flex-1 justify-center ${hasLiked ? 'text-blue-600' : 'text-gray-600'}`}>
            <div className={`icon-thumbs-up text-xl ${hasLiked ? 'fill-current' : ''}`}></div>
            <span className="font-medium">{hasLiked ? 'Đã thích' : 'Thích'}</span>
          </button>
          <button onClick={() => setShowComments({...showComments, [post.objectId]: !showComments[post.objectId]})}
            className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors flex-1 justify-center">
            <div className="icon-message-circle text-xl text-gray-600"></div>
            <span className="text-gray-600 font-medium">Bình luận</span>
          </button>
        </div>
      </div>

      {showComments[post.objectId] && (
        <div className="border-t border-gray-200 px-4 py-3">
          <div className="space-y-3 mb-3">
            {comments.map((comment, idx) => (
              <div key={idx}>
                <div className="flex items-start space-x-2">
                  <img src={comment.objectData.userAvatar} className="w-8 h-8 rounded-full" />
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-2xl px-3 py-2">
                      <div className="font-semibold text-sm">{comment.objectData.userName}</div>
                      <p className="text-sm">{comment.objectData.content}</p>
                    </div>
                    <div className="flex items-center space-x-3 mt-1 ml-3 text-xs text-gray-500">
                      <span>{new Date(comment.objectData.createdAt).toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'})}</span>
                      <button onClick={() => setShowReply({...showReply, [comment.objectId]: !showReply[comment.objectId]})}
                        className="font-semibold hover:underline">Trả lời</button>
                    </div>
                  </div>
                </div>
                
                {(replies[comment.objectId] || []).map((reply, ridx) => (
                  <div key={ridx} className="ml-10 mt-2 flex items-start space-x-2">
                    <img src={reply.objectData.userAvatar} className="w-7 h-7 rounded-full" />
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl px-3 py-2">
                        <div className="font-semibold text-sm">{reply.objectData.userName}</div>
                        <p className="text-sm">{reply.objectData.content}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {showReply[comment.objectId] && (
                  <div className="ml-10 mt-2 flex items-start space-x-2">
                    <img src={user.avatar || 'https://ui-avatars.com/api/?name=' + user.name} className="w-7 h-7 rounded-full" />
                    <div className="flex-1 flex items-center space-x-2">
                      <input
                        type="text"
                        value={replyText[comment.objectId] || ''}
                        onChange={(e) => setReplyText({...replyText, [comment.objectId]: e.target.value})}
                        onKeyPress={(e) => e.key === 'Enter' && onReply(post.objectId, comment.objectId)}
                        className="flex-1 px-3 py-2 bg-gray-100 rounded-full text-sm focus:outline-none"
                        placeholder="Viết câu trả lời..."
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex items-start space-x-2">
            <img src={user.avatar || 'https://ui-avatars.com/api/?name=' + user.name} className="w-8 h-8 rounded-full" />
            <div className="flex-1 flex items-center space-x-2">
              <input
                type="text"
                value={commentText[post.objectId] || ''}
                onChange={(e) => setCommentText({...commentText, [post.objectId]: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && onComment(post.objectId)}
                className="flex-1 px-3 py-2 bg-gray-100 rounded-full text-sm focus:outline-none"
                placeholder="Viết bình luận..."
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}