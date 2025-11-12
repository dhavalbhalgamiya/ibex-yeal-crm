import { setLoginFlag, setLoginUser } from "../auth/authAction";
import { api, getToken } from "../../../api";
import { history } from "../../../history";
import { toastr } from "react-redux-toastr";
import apiService from "../../../api/apiService";

//constants
import { API_ROOT_URL, LOCAL_STORAGE_TOKEN } from "../../../constant/config";
import { SIGN_IN, ME } from "../../../constant/endPoints";

//to login and set user in local storage
export const loginApi = loginData => {
  return async (dispatch, store) => {
    if (loginData.remember) {
      await localStorage.setItem(
        "rememberMe",
        JSON.stringify({
          email: loginData.email,
          password: loginData.password,
          isChecked: loginData.remember
        })
      );
    }
    const sign_in = await signIn(loginData);
    if (sign_in) {
      const userData = await fetchUser();
      dispatch(setLoginUser(userData.payload));
      localStorage.setItem("ibex-yael-crm", JSON.stringify(userData.payload));
      dispatch(setLoginFlag(true));
      toastr.success("Logged in Successfully");
      history.push("/");
    }
  };
};

//login with microsoft
export const msLogin = async () => {
  const tokenData = await getToken();
  window.location.href = `${API_ROOT_URL}/ms_graph/login?token=${tokenData.token}`;
};

//logout
export const logoutApi = async () => {
  apiService.logOut();
  localStorage.removeItem("ibex-yael-crm");
  localStorage.removeItem(LOCAL_STORAGE_TOKEN);
};

// signin with user email and password
const signIn = async ({ email, password }) => {
  const tokenData = await getToken(true);
  const path = `${API_ROOT_URL}/${SIGN_IN}?token=${tokenData.token}`;
  const credentials = new FormData();
  credentials.append("email", email);
  credentials.append("password", password);
  const signinApi = await api(path, credentials, "post");
  if (signinApi.status === 200) {
    return true;
  } else {
    return false;
  }
};

//to fetch current user data.
export const fetchUser = async () => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/${ME}?token=${tokenData.token}`;
  const userData = await api(url, {}, "get");
  return userData.data;
};
