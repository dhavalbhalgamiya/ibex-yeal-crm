import { api, getToken } from "../../../api";
import { API_ROOT_URL } from "../../../constant/config";

export const getUsersApi = () => {
  return async dispatch => {
    const tokenData = await getToken();

    const url = `${API_ROOT_URL}/users?token=${tokenData.token}`;
    const data = await api(url, {}, "get");
    if (data) {
      let user = data.data.payload;
      let managerUser = user.filter(
        i =>
          i.status === "active" && (i.role === "admin" || i.role === "manager")
      );
      dispatch({
        type: "USER/USERS",
        payload: { data: managerUser }
      });
    }
  };
};
