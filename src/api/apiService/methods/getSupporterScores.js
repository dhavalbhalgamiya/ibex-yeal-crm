import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getSupporterScores = async (tokenData) => {
  const { url, method } = apiEndpoints.supporterScores.fetch;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getSupporterScores;
