import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleScoreSettings = async (tokenData, settingId, request) => {
  const { url } = apiEndpoints.attachments;
  const subPath = url
    .replace('/settingId', settingId ? `/${settingId}` : '');

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default handleScoreSettings;
