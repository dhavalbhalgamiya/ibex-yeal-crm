import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';
import getTermsFilters from './getTermsFilters';

const updateSQR = async (tokenData, businessId, type, data, query) => {
  const { url, method } = apiEndpoints.sqr.update;
  const filtersString = getTermsFilters(query.filters);

  const path =
    `${API_ROOT_URL}/${url}?token=${tokenData.token}` +
    `&business_id=${businessId}&report_type=${type}${filtersString}`;

  const { json } = await apiCall(path, { method, body: data });
  return json;
};

export default updateSQR;
