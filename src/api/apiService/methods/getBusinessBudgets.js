import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessBudgets = async (tokenData, businessId, month) => {
  const { url, method } = apiEndpoints.businesses.budgets.get;

  const subPath = url
    .replace('businessId', businessId)
    .replace('month', month);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getBusinessBudgets;
