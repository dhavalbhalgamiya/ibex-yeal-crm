import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateBusinessCampaignGroupById = async (tokenData, accountId, bodyData) => {
  bodyData.account_id = accountId;
  const body = JSON.stringify(bodyData);
  const { url, method } = apiEndpoints.campaignGroups.create;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default updateBusinessCampaignGroupById;
