import { fetchData } from '../methods';
import { getToken } from '../token';
import { API_ROOT_URL } from '../../constant/config';
let _msToken = null;
export const msFetch = async (...args) => {
  if (!_msToken) {
    await refreshMsToken();
  }

  args[1] = args[1] || {};
  args[1].headers = args[1].headers || {};
  args[1].headers.Authorization = _msToken;

  let result = await fetch(...args);

  if (result.status === 401) {
    await refreshMsToken();
    args[1].headers.Authorization = _msToken;
    result = await fetch(...args);
  }
  return result;
};
export const refreshMsToken = async () => {
  try {
    _msToken = await fetchData('/ms_graph/token');
    // console.log(_msToken, 'tokenn');
  } catch (err) {
    const tokenData = await getToken(); // TODO: rewrite
    // console.log(tokenData, 'tokenData');
    window.location = `${API_ROOT_URL}/ms_graph/login?token=${tokenData.token}`;
  }
};
