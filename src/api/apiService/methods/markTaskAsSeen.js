import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

export default async function markTaskAsSeen(tokenData, taskId) {
  const { url, method } = apiEndpoints.tasks.markAsSeen;
  const path = `${API_ROOT_URL}/${url.replace('taskId', taskId)}?token=${
    tokenData.token
  }`;
  const { json } = await apiCall(path, { method });

  return json;
}
