import { api } from "../../api";
import apiEndpoints from "../apiEndpoints";
import { apiCall, API_ROOT_URL } from "../apiUtils";

const getMe = async tokenData => {
  const { url, method } = apiEndpoints.users.me;
  const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}`;
  // const { json } = await apiCall(path, { method });
  const res = await api(path, {}, "get");
  return res.data;
};

export default getMe;
