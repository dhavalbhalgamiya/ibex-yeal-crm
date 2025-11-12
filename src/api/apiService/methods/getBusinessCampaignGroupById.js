import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessCampaignGroupById = async (tokenData, campaignGroupId) => {
  const { url, method } = apiEndpoints.campaignGroups.fetch;

  const subPath = url
    .replace('campaignGroupId', campaignGroupId);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getBusinessCampaignGroupById;
