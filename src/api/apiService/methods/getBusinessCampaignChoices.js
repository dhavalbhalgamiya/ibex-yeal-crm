import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessCampaignChoices = async (tokenData, accountId, params) => {
  const { url, method } = apiEndpoints.campaigns.fetch;

  const args = Object.entries(params.q).reduce((acc, [k, v]) => `${acc}&${k}=${v || ''}`, '');
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&account_id=${accountId}${args}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getBusinessCampaignChoices;
