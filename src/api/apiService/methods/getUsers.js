import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getUsers = async (tokenData, params) => {
  const { url, method } = apiEndpoints.users.fetch;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, ...params });

  return json;
};

export default getUsers;
