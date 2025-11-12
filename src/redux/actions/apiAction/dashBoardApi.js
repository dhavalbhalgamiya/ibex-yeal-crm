import { api, getToken } from "../../../api";
import { toastr } from "react-redux-toastr";
import { getSummariesApi } from "./summariesApi";

//constants
import { API_ROOT_URL } from "../../../constant/config";
import {
  BUSINESSESURL,
  BUSINESS_GROUP,
  USERS
} from "../../../constant/endPoints";

//Return all businessList
export const businessApi = async all => {
  const tokenData = await getToken();
  const statusFilter = all ? "&status=all" : "";
  const url = `${API_ROOT_URL}/${BUSINESSESURL}?token=${tokenData.token}${statusFilter}`;
  const businessList = await api(url, {}, "get");
  if (businessList.status === 200) {
    return businessList.data.payload;
  } else {
    toastr.error("Unable to fetch Business");
    return false;
  }
};

//Return all businessGroup
export const businessGroupApi = async () => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/${BUSINESS_GROUP}?token=${tokenData.token}`;
  const businessGroup = await api(url, {}, "get");
  if (businessGroup.status === 200) {
    return businessGroup.data.payload;
  } else {
    toastr.error("Unable to fetch Business");
    return false;
  }
};

//To get the current user details
export const fetchUsersApi = () => {
  return async (dispatch, store) => {
    const tokenData = await getToken();
    const url = `${API_ROOT_URL}/${USERS}?token=${tokenData.token}`;
    const allUsers = await api(url, {}, "get");
    if (allUsers.status === 200) {
      //set all active users
      let activeUsers = allUsers.data.payload.filter(
        i => i.status === "active"
      );
      return activeUsers;
    } else {
      return false;
    }
  };
};

/**
 *
 * @param {Account id} accId
 * @returns Maximum budget
 */
export const budgetMax = async accId => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/accounts/${accId}/budget_max?token=${tokenData.token}`;
  const budget = await api(url, {}, "get");
  if (budget.status === 200) {
    return budget.data.payload;
  }
  return false;
};

export const getCampaign = async params => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/campaigns?token=${tokenData.token}&account_id=${params.accountId}&channel=${params.channel}&active=${params.active}&unassigned=${params.unassigned}&q=${params.q}`;
  let campaign = await api(url, {}, "get");
  if (campaign.status === 200) {
    return campaign.data.payload;
  }
  return false;
};

export const createCampaign = async params => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/campaign_groups/create?token=${tokenData.token}`;
  let campaignApi = await api(url, params, "post");
  if (campaignApi.status === 200) {
    return true;
  }
  return false;
};

export const updateCampaign = async (campId, params) => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/campaign_groups/${campId}/update?token=${tokenData.token}`;
  let campaignApi = await api(url, params, "post");
  if (campaignApi.status === 200) {
    return true;
  }
  return false;
};

export const deleteCampaign = async campId => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/campaign_groups/${campId}?token=${tokenData.token}`;
  let campaign = await api(url, {}, "delete");
  if (campaign.status === 200) {
    return campaign.data.payload;
  }
  return false;
};

export const getCampaignById = async camp_id => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/campaign_groups/${camp_id}?token=${tokenData.token}`;
  let campaign = await api(url, {}, "get");
  if (campaign.status === 200) {
    return campaign.data.payload;
  }
  return false;
};

export const confirm = async (type, budget_id) => {
  console.log(budget_id);
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/budgets/${budget_id}/${type}?token=${tokenData.token}`;
  let budget = await api(url, {}, "post");
  console.log(budget)
  if (budget.status === 200) {
    return budget.data.payload;
  }
  return false;
};

export const getBudget = async (date, business_id) => {
  const tokenData = await getToken();
  const url = `${API_ROOT_URL}/businesses/${business_id}/budgets/${date}?token=${tokenData.token}`;
  let budget = await api(url, {}, "get");
  if (budget.status === 200) {
    return budget.data.payload;
  }
  return false;
};

export const setBudget = async (date, business_id, data) => {
  const tokenData = await getToken();
  let {
    budget,
    goal_type,
    goal_value,
    is_monthly,
    since,
    until,
    weekday_factors,
    daily_factors,
    spend,
    accounts
  } = data;
  let customData = {
    budget,
    goal_type,
    goal_value,
    is_monthly,
    since,
    until,
    weekday_factors,
    daily_factors,
    spend
  };
  let customAccounts = [];
  for (let a = 0; a < accounts.length; a++) {
    let customCampaign = [];
    for (let c = 0; c < accounts[a].campaign_groups.length; c++) {
      let {
        budget,
        goal_type,
        goal_value,
        is_monthly,
        since,
        until,
        weekday_factors,
        daily_factors
      } = accounts[a].campaign_groups[c];
      let customCampModel = {
        name: accounts[a].campaign_groups[c].model.name,
        waiting_for_client:
          accounts[a].campaign_groups[c].model.waiting_for_client
      };
      let camp = {
        budget,
        goal_type,
        goal_value,
        is_monthly,
        since,
        until,
        weekday_factors,
        daily_factors,
        model: customCampModel
      };
      if (accounts[a].campaign_groups[c].hasOwnProperty("_id")) {
        camp._id = accounts[a].campaign_groups[c]._id;
      }
      customCampaign.push(camp);
    }
    let {
      _id,
      budget,
      goal_type,
      goal_value,
      is_monthly,
      since,
      until,
      weekday_factors,
      daily_factors
    } = accounts[a];
    let customAccModel = {
      name: accounts[a].model.name,
      type: accounts[a].model.type,
      status: accounts[a].model.status
    };
    let acc = {
      _id,
      budget,
      goal_type,
      goal_value,
      is_monthly,
      since,
      until,
      weekday_factors,
      daily_factors,
      model: customAccModel,
      campaign_groups: customCampaign
    };
    customAccounts.push(acc);
  }

  customData.accounts = customAccounts;
  console.log("DATA", customData);
  const url = `${API_ROOT_URL}/businesses/${business_id}/budgets/${date}?token=${tokenData.token}`;
  let budgetApi = await api(url, customData, "post");
  if (budgetApi.status === 200) {
    return budgetApi.data.payload;
  }
  return false;
};
