import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessReport = async (tokenData, businessId, params) => {
  const { url, method } = apiEndpoints.businesses.report;
  const {
    accounts,
    // compareStart,
    comparison,
    end,
    groupBy,
    groupNames,
    separate,
    // shownColumns,
    start,
  } = params.q;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&business_id=${businessId}`
    + `&accounts=${JSON.stringify(accounts)}&group_names=${JSON.stringify(groupNames)}`
    + `&separate=${JSON.stringify(separate)}&end=${end}&start=${start}&group_by=${JSON.stringify([groupBy])}`
    + `&comparison=${comparison}`;
  const { json } = await apiCall(path, { method });

  return json;
};

export default getBusinessReport;
