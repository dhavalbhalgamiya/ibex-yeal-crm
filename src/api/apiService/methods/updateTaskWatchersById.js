import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateTaskWatchersById = async (tokenData, taskId, userId, action) => {
  const { url, method } = apiEndpoints.tasks.watchers;

  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?`
    + `token=${tokenData.token}&action=${action}&user_id=${userId}`;

  const { json } = await apiCall(path, { method });

  return json;
};

export default updateTaskWatchersById;
