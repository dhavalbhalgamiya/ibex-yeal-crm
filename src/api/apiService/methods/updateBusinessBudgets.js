import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const updateBusinessBudgets = async (tokenData, businessId, month, params) => {
  const { url, method } = apiEndpoints.businesses.budgets.update;

  const body = JSON.stringify(params);

  const subPath = url
    .replace('businessId', businessId)
    .replace('month', month);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default updateBusinessBudgets;
