import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';
import { api } from '../../api';

const loginIn = async (tokenData, { email, password }) => {
  if (!email.length) {
    throw new Error('Email is incorrect');
  }

  if (!password.length) {
    throw new Error('Password is incorrect');
  }
  const { url, method } = apiEndpoints.auth.sign_in;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;

  const credentials = new FormData();
  credentials.append('email', email);
  credentials.append('password', password);

  const params = { method, body: credentials };
  // const { json } = await apiCall(path, params);
  const json = await api(path, credentials, 'post');
  console.log('JSON', json.data);
  return json.data;
};

export default loginIn;
