import apiEndpoints from '../apiEndpoints';
import { API_ROOT_URL, buildQueryPath, getBlob } from '../apiUtils';


const handleNegativeKeywords = async (tokenData, businessId, keywordId, request, q) => {
  const { url } = apiEndpoints.negative_keywords;

  const subPath = url
    .replace('/businessId', businessId ? `/${businessId}` : '')
    .replace('/keywordId', keywordId ? `/${keywordId}` : '');

  const qs = buildQueryPath(q, false);

  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&${qs}`;
  return getBlob(
    await fetch(path, { ...request }),
  );
};

export default handleNegativeKeywords;
