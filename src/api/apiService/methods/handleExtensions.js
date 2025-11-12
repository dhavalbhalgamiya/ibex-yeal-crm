import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleExtensions = async (tokenData, businessId, campaignId, request) => {
  const { url } = apiEndpoints.businesses.extensions;

  const subPath = url
  .replace('businessId', businessId)
  .replace('campaignId', campaignId);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;

  const { json } = await apiCall(path, request);

  return json;
};

export default handleExtensions;
