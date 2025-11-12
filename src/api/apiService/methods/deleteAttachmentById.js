import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const deleteAttachmentById = async (tokenData, attachmentId, params) => {
  const { url, method } = apiEndpoints.business.delete_attachment;
  const path = `${API_ROOT_URL}/${url}${attachmentId}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, ...params });

  return json;
};

export default deleteAttachmentById;
