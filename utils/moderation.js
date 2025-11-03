const moderateContent = async (content) => {
  const systemPrompt = `Bạn là hệ thống kiểm duyệt nội dung. Phân tích văn bản và trả về JSON với format:
  {"flagged": true/false, "reason": "lý do nếu vi phạm"}
  
  Vi phạm nếu có: ngôn từ thô tục, bạo lực, phân biệt đối xử, nội dung không phù hợp học sinh.`;
  
  try {
    let result = await invokeAIAgent(systemPrompt, content);
    result = result.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(result);
  } catch (error) {
    return { flagged: false, reason: '' };
  }
};