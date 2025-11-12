import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';
import getBusinessNewParams from './getBusinessNewParams';

const createBusiness = async (tokenData, params) => {
  const body = JSON.stringify(getBusinessNewParams(params));

  const { url, method } = apiEndpoints.businesses.create;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;

  const { json } = await apiCall(path, { method, body });

  return json;
};

export default createBusiness;
