import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const setBusinessStandard = async (tokenData, businessId, request) => {
  const { url } = apiEndpoints.businesses.sqr_standard;
  const subPath = url.replace('businessId', businessId);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default setBusinessStandard;
