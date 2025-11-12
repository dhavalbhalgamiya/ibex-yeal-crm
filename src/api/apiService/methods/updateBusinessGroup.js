import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateBusinessGroup = async (tokenData, businessGroupId, params) => {
  const { url, method } = apiEndpoints.groups.update;

  const body = new FormData();
  body.append('status', params.isDashboardHidden ? 'inactive' : 'active');
  body.append('image', params.logo);
  body.append('name', params.name);

  const path = `${API_ROOT_URL}/${url.replace('businessGroupId', businessGroupId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default updateBusinessGroup;
