import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleComments = async (tokenData, commentId, request) => {
  const { url } = apiEndpoints.tasks.comments;

  const subPath = url
    .replace('/commentId', commentId ? `/${commentId}` : '');

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);
  return json;
};

export default handleComments;
