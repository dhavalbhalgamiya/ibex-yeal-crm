import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const createBusinessGroup = async (tokenData, params) => {
  const { url, method } = apiEndpoints.groups.create;

  const body = new FormData();
  body.append('status', params.isDashboardHidden ? 'inactive' : 'active');
  body.append('image', params.logo);
  body.append('name', params.name);

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default createBusinessGroup;
