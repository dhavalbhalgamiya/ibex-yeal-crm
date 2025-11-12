import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL } from '../apiUtils';

const confirmBusinessDocument = async (tokenData, budgetId, document) => {
  const { url, method } = apiEndpoints.businesses.confirmBudget;

  const subPath = url
    .replace('budgetId', budgetId)
    .replace('_document', document);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
  const { json } = await apiCall(path, { method, body: {} });

  return json;
};

export default confirmBusinessDocument;
