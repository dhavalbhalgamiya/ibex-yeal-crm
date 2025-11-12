import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateBusinessAccount = async (tokenData, businessId, accountId, request) => {
  const { url } = apiEndpoints.businesses.accounts;
  const subPath = url
  .replace('businessId', businessId)
  .replace('accountId', accountId);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default updateBusinessAccount;
