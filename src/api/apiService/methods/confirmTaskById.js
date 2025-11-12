import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const confirmTaskById = async (tokenData, taskId) => {
  const { url, method } = apiEndpoints.tasks.confirm;
  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body: {} });

  return json;
};

export default confirmTaskById;
