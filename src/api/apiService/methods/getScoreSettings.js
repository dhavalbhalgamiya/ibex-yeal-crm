import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getScoreSettings = async (tokenData, params, date = null) => {
  const { url, method } = apiEndpoints.scoreSettings.fetch;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&date=${date}`;
  const { json } = await apiCall(path, { method, ...params });

  return json;
};

export default getScoreSettings;
