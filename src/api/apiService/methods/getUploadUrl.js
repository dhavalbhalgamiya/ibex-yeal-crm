import { API_ROOT_URL } from '../apiUtils';

const baseUrl = `${API_ROOT_URL}/attachments`;
const getUploadUrl = (section) => {
  switch (section) {
    case 'task':
      return `${baseUrl}/taskFiles/`;
    case 'business':
      return `${baseUrl}/business`;
    case 'account':
      return `${baseUrl}/account`;
    default:
      return `${baseUrl}/common`;
  }
};

export default (section, instanceId, token) => `${getUploadUrl(section)}?token=${token}`;
