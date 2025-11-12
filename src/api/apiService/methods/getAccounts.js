import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getAccounts = async (tokenData, businessId, present, plain) => {
  const { url, method } = apiEndpoints.account.fetch;

  let path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  if (businessId) {
    path = `${path}&business_id=${businessId}`;
  }
  if (present) {
    path = `${path}&present=${present}`;
  }
  if (plain) {
    path = `${path}&plain=${plain}`;
  }

  const { json } = await apiCall(path, { method });
  return json;
};

export default getAccounts;
