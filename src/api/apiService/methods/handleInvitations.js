import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleInvitations = async (tokenData, inviteId, request) => {
  const { url } = apiEndpoints.invitations;
  const subPath = url
  .replace('/inviteId', inviteId ? `/${inviteId}` : '');

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default handleInvitations;
