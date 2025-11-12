import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleMeetingReports = async (tokenData, request) => {
  const { url } = apiEndpoints.meeting_reports;

  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);
  return json;
};

export default handleMeetingReports;
