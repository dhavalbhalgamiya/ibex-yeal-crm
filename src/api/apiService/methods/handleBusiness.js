import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL, buildQueryPath } from '../apiUtils';

const handleBusiness = async (tokenData, businessId, part, request, query) => {
  const { url } = apiEndpoints.businesses.main;

  const subPath = url
    .replace('businessId', businessId)
    .replace('/partName', part ? `/${part}` : '');
  const qs = buildQueryPath(query, false);
  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&${qs}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default handleBusiness;
