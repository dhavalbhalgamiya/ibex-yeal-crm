import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleSyncs = async (tokenData, syncId, request) => {
  const { url } = apiEndpoints.syncs;
  if (syncId.length > 1) {
    const subPath = url.replace('/syncId', '/' + syncId);
    const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
    const { json } = await apiCall(path, request);
    if (json.ok) {
      return json.payload;
    }
  } else {
    const subPath = url.replace('/syncId', '');
    const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
    const { json } = await apiCall(path, request);
    if (json.ok) {
      return json.payload;
    }
  }

  return null;
};

export default handleSyncs;
