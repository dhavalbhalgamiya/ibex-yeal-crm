import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const moveTaskById = async (tokenData, taskId, mode, ref) => {
  const { url, method } = apiEndpoints.tasks.move;
  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${tokenData.token}&mode=${mode}&ref=${ref}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default moveTaskById;
