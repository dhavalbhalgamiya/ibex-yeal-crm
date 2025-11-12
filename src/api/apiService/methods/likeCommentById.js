import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const likeCommentById = async (tokenData, commentId, like) => {
  const { url, method } = apiEndpoints.tasks.commentLike;

  const path = `${API_ROOT_URL}/${url.replace('commentId', commentId)}?token=${tokenData.token}&like=${like}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default likeCommentById;
