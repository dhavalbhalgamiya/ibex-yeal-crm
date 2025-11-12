import apiEndpoints from '../apiEndpoints';
import { apiCall, API_ROOT_URL, buildQueryPath } from '../apiUtils';

const handleFeed = async (tokenData, feedId, query) => {
  const { url } = apiEndpoints.feed;

  const subPath = url
    .replace('/feedId', feedId ? `/${feedId}` : '');
  const qs = buildQueryPath(query, false);
  const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&${qs}`;
  const { json } = await apiCall(path);

  return json;
};

export default handleFeed;
