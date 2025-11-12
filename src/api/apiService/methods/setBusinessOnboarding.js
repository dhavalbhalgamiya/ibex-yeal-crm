import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const setBusinessOnboarding = async (tokenData, businessId, data) => {
  const body = JSON.stringify({ body: data });

  const { url, method } = apiEndpoints.businesses.onboardingSet;
  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body });

  return json;
};

export default setBusinessOnboarding;
