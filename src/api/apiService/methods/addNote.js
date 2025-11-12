import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const addNote = async (tokenData, data) => {
  const { url } = apiEndpoints.tasks.main;
  const body = JSON.stringify(data);

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method: 'POST', body });

  return json;
};

export default addNote;
