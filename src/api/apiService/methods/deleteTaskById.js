import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const deleteTaskById = async (tokenData, taskId, withSubtasks, params) => {
  const body = JSON.stringify(withSubtasks);
  const { url, method } = apiEndpoints.tasks.delete;
  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body, ...params });

  return json;
};

export default deleteTaskById;
