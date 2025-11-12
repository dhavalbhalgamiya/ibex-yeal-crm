import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getSqrStandard = async (tokenData, businessId) => {
  const { url, method } = apiEndpoints.sqr.sqrStandard;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&business_id=${businessId}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getSqrStandard;
