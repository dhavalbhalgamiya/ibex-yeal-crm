import { API_ROOT_URL, blobCall } from '../apiUtils';
import getTermsFilters from './getTermsFilters';

const getSqrReport = async (
  tokenData,
  businessId,
  reportType,
  query,
  dateRange
) => {
  const subPath = 'terms/export';
  const { order, orderKey, page, filters } = query;
  const filtersString = getTermsFilters(filters);
  const path = `${
    `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&date_range=${dateRange}&order=${order}` +
    `&order_key=${orderKey}&business_id=${businessId}&report_type=${reportType}&page=${
      page || 1
    }`
  }${filtersString}`;
  const result = await blobCall(path, query);
  return result;
};

export default getSqrReport;
