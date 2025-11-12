import qs from 'query-string';
import apiEndpoints from '../../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../../apiUtils';

export const getInfo = async (tokenData, businessId) => {
  const { url, method } = apiEndpoints.businesses.chat;

  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}`
    + `?token=${tokenData.token}`;

  const { json } = await apiCall(path, { method });

  return json;
};

export const getHistory = async (tokenData, businessId, pagination) => {
  const { url, method } = apiEndpoints.businesses.chatHistory;

  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}`
    + `?token=${tokenData.token}&${qs.stringify(pagination)}`;

  const { json } = await apiCall(path, { method });

  return json;
};

export const sendMessage = async (tokenData, businessId, body) => {
  const { url, method } = apiEndpoints.businesses.sendMessage;

  const path = `${API_ROOT_URL}/${url.replace('businessId', businessId)}`
    + `?token=${tokenData.token}`;

  const { json } = await apiCall(path, { method, body: JSON.stringify(body) });

  return json;
};

export default {
  getInfo,
  getHistory,
  sendMessage,
};
