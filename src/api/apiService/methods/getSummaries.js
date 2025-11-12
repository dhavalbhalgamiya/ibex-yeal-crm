import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getSummaries = async (tokenData, params, businessId = null) => {
  const { url, method } = apiEndpoints.summaries.fetch;
  const month = params.q.month.split('-').reverse().join('-');
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&with_sub_summaries=true&business_id=${businessId}`;
  const extraParams = [];

  for (const [key, value] of Object.entries(params.q)) {
    if (!value || value === undefined) {
      continue;
    }

    if (key === 'month') {
      extraParams.push({ key: 'month', value: month });
      continue;
    }

    if (key === 'manager') {
      extraParams.push({ key: 'manager_id', value });
      continue;
    }

    extraParams.push({ key, value });
  }

  const callPath = path + extraParams.map(({ key, value }) => `&${key}=${value}`).join('');
  const { json } = await apiCall(callPath, { method, ...params });

  return json;
};

export default getSummaries;
