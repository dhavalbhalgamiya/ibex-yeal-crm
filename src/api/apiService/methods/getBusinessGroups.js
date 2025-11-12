import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const getBusinessGroups = async (tokenData, { signal, ...params }, all) => {
  const groupsUrl = apiEndpoints.groups.fetch.url;
  const groupsMethod = apiEndpoints.groups.fetch.method;
  const statusFilter = all ? '&status=all' : '';
  const groupsPath = `${API_ROOT_URL}/${groupsUrl}?token=${tokenData.token}${statusFilter}`;
  const groupsJson = await apiCall(groupsPath, { groupsMethod, signal, ...params });

  return groupsJson;
};

export default getBusinessGroups;
