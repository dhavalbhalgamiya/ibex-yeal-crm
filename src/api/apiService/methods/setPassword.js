import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const setPassword = async (tokenData, password) => {
  const { url, method } = apiEndpoints.users.set_password;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const json = apiCall(path, { method, body: JSON.stringify(password) });

  return json;
};

export default setPassword;
