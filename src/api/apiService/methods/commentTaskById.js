import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const commentTaskById = async (tokenData, taskId, comment) => {
  const { url, method } = apiEndpoints.tasks.comment;

  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${tokenData.token}`;
  const body = JSON.stringify({ comment });
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default commentTaskById;
