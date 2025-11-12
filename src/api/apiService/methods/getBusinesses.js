import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinesses = async (tokenData, { signal, ...params }, all) => {
  const businessesUrl = apiEndpoints.businesses.fetch.url;
  const businessesMethod = apiEndpoints.businesses.fetch.method;
  const statusFilter = all ? '&status=all' : '';
  const businessesPath = `${API_ROOT_URL}/${businessesUrl}?token=${tokenData.token}${statusFilter}`;
  const businessesJson = await apiCall(businessesPath, { businessesMethod, signal, ...params });

  return businessesJson;
};

export default getBusinesses;
