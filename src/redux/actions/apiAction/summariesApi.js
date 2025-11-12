import apiService, { API_ROOT_URL } from "../../../api/apiService";
import { apiCall } from "../../../api/apiService/apiUtils";
import apiEndpoints from "../../../api/apiService/apiEndpoints";
import { mapTypedSummary } from "../../../api/apiService/mappers";
import { DETAILS_DATA, DETAILS_JSON_DATA } from "../../storeConfig/type";

import { api, getToken } from "../../../api";
import { store } from "../../storeConfig/store";
import { setTableLoader } from "../loader/loaderAction";

//to get summaries details
export const getSummariesDetailApi = (tokenData, params, businessId) => {
  return async (dispatch, store) => {
    const { url, method } = apiEndpoints.summaries.fetch;
    const month = params.q.month.split("-").reverse().join("-");
    const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&with_sub_summaries=true&business_id=${businessId}`;
    const extraParams = [];

    for (const [key, value] of Object.entries(params.q)) {
      if (!value || value === undefined) {
        continue;
      }

      if (key === "month") {
        extraParams.push({ key: "month", value: month });
        continue;
      }

      if (key === "manager") {
        extraParams.push({ key: "manager_id", value });
        continue;
      }

      extraParams.push({ key, value });
    }

    const callPath =
      path + extraParams.map(({ key, value }) => `&${key}=${value}`).join("");
    const { json } = await apiCall(callPath, {
      method,
      ...params
    });
    const getSingleBusiness = data => {
      if (!data) {
        return undefined;
      }

      if (data.model_type === "business") {
        return data;
      }

      return data.sub_summaries.find(item => item.model._id === businessId);
    };

    if (json.ok) {
      dispatch({
        type: DETAILS_JSON_DATA,
        data: json
      });
      // console.log(json.payload);
      // console.log(mapTypedSummary(getSingleBusiness(json.payload.results[0])));
      if (businessId) {
        dispatch({
          type: DETAILS_DATA,
          payload: {
            data: mapTypedSummary(getSingleBusiness(json.payload.results[0]))
          }
        });
      } else {
        dispatch({ type: DETAILS_DATA, payload: "" });
      }
      return businessId
        ? mapTypedSummary(getSingleBusiness(json.payload.results[0]))
        : {
            pagination: {
              count: json.payload.pagination.count,
              page: json.payload.pagination.page,
              pageSize: json.payload.pagination.page_size
            },
            results: json.payload.results.map(summary =>
              mapTypedSummary(summary)
            )
          };
    }

    return { pagination: {}, results: [] };
  };
};

export const getSummariesApi = (
  tokenData,
  q,
  businessId,
  sort,
  orderKey,
  month,
  manager_id
) => {
  return async (dispatch, store) => {
    const { url } = apiEndpoints.summaries.fetch;
    let path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&with_sub_summaries=true&business_id=${businessId}&order=${sort}`;
    // for searching business name
    if (q) {
      path += `&q=${q}`;
    }
    // for sorting any row
    if (orderKey) {
      path += `&orderKey=${orderKey}`;
    }
    // for month parameter
    if (month) {
      path += `&month=${month}`;
    }
    // for manager_id parameter
    if (manager_id) {
      path += `&manager_id=${manager_id}`;
    }
    await api(path, {}, "get")
      .then(data => {
        if (data) {
          dispatch({
            type: "DASHBOARD/DASHBOARD_DATA",
            payload: { data: data.data.payload }
          });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
};

export const getDashboardSummary = (
  tokenData,
  q,
  businessId,
  sort,
  orderKey,
  month,
  manager_id,
  page = 1
) => {
  return async (dispatch, store) => {
    // dispatch(setTableLoader(true));
    const { url } = apiEndpoints.summaries.fetch;
    let path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&with_sub_summaries=true&business_id=${businessId}&order=${sort}`;
    // for searching business name
    if (q) {
      path += `&q=${q}`;
    }
    // for sorting any row
    if (orderKey) {
      path += `&orderKey=${orderKey}`;
    }
    // for month parameter
    if (month) {
      path += `&month=${month}`;
    }
    // for manager_id parameter
    if (manager_id) {
      path += `&manager_id=${manager_id}`;
    }

    path += `&page=${page}`;
    let summaries = await api(path, {}, "get");
    // dispatch(setTableLoader(false));
    if (summaries.status === 200) {
      dispatch({
        type: "DASHBOARD/DASHBOARD_DATA",
        payload: { data: summaries.data.payload }
      });
      return summaries.data.payload;
    } else return [];
  };
};

// api for support score

export const getSupporterScores = () => {
  return async dispatch => {
    const tokenData = await getToken();
    const url = `${API_ROOT_URL}/supporter_scores?token=${tokenData.token}`;
    const data = await api(url, {}, "get");
    if (data) {
      dispatch({
        type: "DASHBOARD/SCORES",
        payload: { data: data.data }
      });
    }
  };
};
