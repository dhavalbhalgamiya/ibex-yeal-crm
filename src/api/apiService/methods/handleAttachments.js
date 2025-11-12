import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const handleAttachments = async (tokenData, attachmentId, request) => {
  const { url } = apiEndpoints.attachments;
  const subPath = url
    .replace('/attachmentId', attachmentId ? `/${attachmentId}` : '');

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, request);

  return json;
};

export default handleAttachments;
