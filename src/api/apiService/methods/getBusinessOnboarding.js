import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessOnboarding = async (tokenData, businessId) => {
  const { url, method } = apiEndpoints.businesses.onboardingGet;
  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getBusinessOnboarding;
