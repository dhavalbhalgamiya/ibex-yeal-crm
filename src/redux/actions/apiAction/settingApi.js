import { api, getToken } from "../../../api";
import { toastr } from "react-redux-toastr";
import moment from "moment";
import { store } from "../../storeConfig/store";
import { history } from "../../../history";

//constants
import { API_ROOT_URL } from "../../../constant/config";
import { UPDATE_SETTINGS, ACCOUNTS } from "../../../constant/endPoints";

//to update business settings
export const updateSettingApi = data => {
  return async dispatch => {
    const {
      country,
      leader,
      primary_supporter,
      type,
      supporters,
      marketing_start_date,
      group,
      ...rest
    } = data;
    const reqData = {
      country: country.value,
      leader: leader.value,
      primary_supporter: primary_supporter.value,
      supporters: supporters.map(i => {
        return i.value;
      }),
      marketing_start_date: moment(
        new Date(marketing_start_date)
      ).toISOString(),
      type: type.value,
      group: group !== null ? group.value : null,
      ...rest
    };
    const tokenData = await getToken();
    let businessId = store.getState().business.businessId;
    let endPoints = UPDATE_SETTINGS.replace(":id", businessId);
    const url = `${API_ROOT_URL}/${endPoints}?token=${tokenData.token}`;
    const signinApi = await api(url, reqData, "post");
    if (!signinApi.data.ok) {
      toastr.error(signinApi.data.error);
      return false;
    }
    toastr.success("Save Changes Sucessfully");
    history.push("/");
  };
};

//to fetch all accounts
export const accountApi = async () => {
  const tokenData = await getToken();
  let endPoints = `${ACCOUNTS}?token=${tokenData.token}&present=true&plain=true`;
  const url = `${API_ROOT_URL}/${endPoints}`;
  try {
    const accounts = await api(url, {}, "get");
    if (accounts.data.ok) {
      let resAccount = accounts.data.payload;
      return resAccount;
    }
    return false;
  } catch (error) {
    console.log(error);
  }
};

//to get selected accounts from all accounts
export const selectedAccounts = async () => {
  const tokenData = await getToken();
  // let businessId = store.getState().business.businessId;
  let businessId = window.location.pathname
    .split("/businesses/")[1]
    .split("/")[0];
  let endPoints = `${ACCOUNTS}?token=${tokenData.token}&business_id=${businessId}`;
  const url = `${API_ROOT_URL}/${endPoints}`;
  try {
    const accounts = await api(url, {}, "get");
    if (accounts.data.ok) {
      let resAccount = accounts.data.payload;
      return resAccount;
    }
    return false;
  } catch (error) {
    console.log(error);
    return false;
  }
};
