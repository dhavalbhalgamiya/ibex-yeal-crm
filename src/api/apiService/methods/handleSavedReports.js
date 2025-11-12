import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleSavedReports = async (tokenData, reportId, request) => {
  const { url } = apiEndpoints.tasks.comments;

  const subPath = url
    .replace('/reportId', reportId ? `/${reportId}` : '');

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);
  return json;
};

export default handleSavedReports;
