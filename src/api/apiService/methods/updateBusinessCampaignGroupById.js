import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateBusinessCampaignGroupById = async (tokenData, campaignGroupId, bodyData) => {
  const body = JSON.stringify(bodyData);
  const { url, method } = apiEndpoints.campaignGroups.update;

  const path = `${API_ROOT_URL}/`
    + `${url.replace('campaignGroupId', campaignGroupId)}`
    + `?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default updateBusinessCampaignGroupById;
