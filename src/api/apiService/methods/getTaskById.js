import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getTaskById = async (tokenData, params, taskId) => {
  const { url, method } = apiEndpoints.tasks.fetchById;
  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, ...params });
  return json;
};

export default getTaskById;
