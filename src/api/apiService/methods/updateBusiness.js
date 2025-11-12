import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';
import getBusinessNewParams from './getBusinessNewParams';

const updateBusiness = async (tokenData, businessId, params) => {
  const body = JSON.stringify(getBusinessNewParams(params));
  const { url, method } = apiEndpoints.businesses.update;
  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default updateBusiness;
