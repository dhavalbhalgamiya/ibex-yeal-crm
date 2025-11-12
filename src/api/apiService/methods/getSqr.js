import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL, snakeCase } from '../apiUtils';
import getTermsFilters from './getTermsFilters';

const getSqr = async (tokenData, businessId, params) => {
  const { url, method } = apiEndpoints.sqr.fetch;
  const {
    dateRange,
    page,
    filters,
    orderKey,
    order,
  } = params.q;

  const filtersString = getTermsFilters(filters);

  const path = `${`${API_ROOT_URL}/${url}?token=${tokenData.token}&date_range=${dateRange}`
    + `&business_id=${businessId}&report_type=sqr`
    + `&order=${order}&order_key=${snakeCase(orderKey)}`
    + `&page=${page || 1}`}${filtersString}`;

  const { json } = await apiCall(path, { method, ...params });
  return json;
};

export default getSqr;
