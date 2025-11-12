import {
  setSqrStandard,
  setSqrScoreMetrics,
  setSqr,
  setNGram,
  setSyncData,
  setSyncFlag
} from "../../actions/sqr/sqrAction";
import { mapSQRResults } from "../../../constant/mappers";
import { getToken, api } from "../../../api";
import {
  getTermsFilters,
  snakeCase,
  apiCall,
  fetchData,
  blobCall,
  buildQueryPath,
  getBlob
} from "../../../api/methods";

//constants
import { API_ROOT_URL } from "../../../constant/config";
import {
  SQR,
  SYNC,
  NEGATIVE_KEYWORDS,
  BUSINESSES
} from "../../../constant/endPoints";

let syncInterval = 0;

//to get sqrStandards
export const getSqrStandard = (tokenData, businessId) => {
  return async (dispatch, store) => {
    const { url, method } = SQR.sqrStandard;

    const path = `${API_ROOT_URL}/${url}?token=${tokenData.token}&business_id=${businessId}`;
    const { json } = await apiCall(path, { method });
    if (json.ok) {
      dispatch(setSqrStandard(json.payload));
    }
  };
};

//to get sqr score.
export const getSqrScoreMetricPercents = businessId => {
  return async (dispatch, store) => {
    await fetchData(SQR.scoreMetricPercents, {
      business_id: businessId
    }).then(result => dispatch(setSqrScoreMetrics(result)));
  };
};

//to get sqr
export const getSqr = (businessId, params) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url, method } = SQR.fetch;
    const { dateRange, page, filters, orderKey, order } = params.q;

    const filtersString = getTermsFilters(filters);

    const path = `${
      `${API_ROOT_URL}/${url}?token=${tokenData.token}&date_range=${dateRange}` +
      `&business_id=${businessId}&report_type=sqr` +
      `&order=${order}&order_key=${snakeCase(orderKey)}` +
      `&page=${page || 1}`
    }${filtersString}`;

    const { json } = await apiCall(path, { method, ...params });

    if (json.ok) {
      dispatch(setSqr(json.payload));
      return {
        pagination: {
          count: json.payload.pagination.count,
          page: json.payload.pagination.page,
          pageSize: json.payload.pagination.page_size
        },
        results: json.payload.results.map(result => mapSQRResults(result)),
        summary: json.payload.summary,
        totals: json.payload.totals
      };
    }

    return false;
  };
};

//to get Ngram data
export const getNgram = (businessId, params) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url, method } = SQR.fetch;
    const { dateRange, page, filters, orderKey, order } = params.q;

    const filtersString = getTermsFilters(filters);

    const path = `${
      `${API_ROOT_URL}/${url}?token=${tokenData.token}&date_range=${dateRange}` +
      `&business_id=${businessId}&report_type=ngram` +
      `&order=${order}&order_key=${snakeCase(orderKey)}` +
      `&page=${page || 1}`
    }${filtersString}`;

    const { json } = await apiCall(path, { method, ...params });
    if (json.ok) {
      dispatch(setNGram(json.payload));
      return {
        pagination: {
          count: json.payload.pagination.count,
          page: json.payload.pagination.page,
          pageSize: json.payload.pagination.page_size
        },
        results: json.payload.results.map(result => mapSQRResults(result)),
        summary: json.payload.summary,
        totals: json.payload.totals
      };
    }

    return {};
  };
};

//to get sqr reports
export const getSqrReport = (businessId, reportType, query, dateRange) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const subPath = "terms/export";
    const { order, orderKey, page, filters } = query;
    const filtersString = getTermsFilters(filters);
    const path = `${
      `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&date_range=${dateRange}&order=${order}` +
      `&order_key=${orderKey}&business_id=${businessId}&report_type=${reportType}&page=${
        page || 1
      }`
    }${filtersString}`;
    const result = await blobCall(path, query);
    return result;
  };
};

//function for update sqr data
export const updateSQR = (businessId, type, data, query) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url, method } = SQR.update;
    const filtersString = getTermsFilters(query.filters);

    const path =
      `${API_ROOT_URL}/${url}?token=${tokenData.token}` +
      `&business_id=${businessId}&report_type=${type}${filtersString}`;

    const { json } = await apiCall(path, { method, body: data });
    if (json.ok) {
      return json.payload;
    }

    return {};
  };
};

//to handle Negative keywords
export const handleNegativeKeywords = (businessId, keywordId, request, q) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url } = NEGATIVE_KEYWORDS;

    const subPath = url
      .replace("/businessId", businessId ? `/${businessId}` : "")
      .replace("/keywordId", keywordId ? `/${keywordId}` : "");

    const qs = buildQueryPath(q, false);

    const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&${qs}`;
    return getBlob(await fetch(path, { ...request }));
  };
};

//to handle buisness
export const handleBusiness = (businessId, part, request, query) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url } = BUSINESSES.main;

    const subPath = url
      .replace("businessId", businessId)
      .replace("/partName", part ? `/${part}` : "");
    const qs = buildQueryPath(query, false);
    const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}&${qs}`;
    const { json } = await apiCall(path, request);
    if (json.ok) return json.payload;

    return null;
  };
};

//to set business standards
export const setBusinessStandard = (businessId, request) => {
  return async (dispatch, store) => {
    const tokenData = await getToken();

    const { url } = BUSINESSES.sqr_standard;
    const subPath = url.replace("businessId", businessId);

    const path = `${API_ROOT_URL}/${subPath}?token=${tokenData.token}`;
    const { json } = await apiCall(path, {
      method: "POST",
      body: JSON.stringify(request)
    });

    if (json.ok) return json.payload;

    return {};
  };
};

//to handle synchronization.
export const handleSyncs = (syncId, request) => {
  return async (dispatch, store) => {
    let response = await fetchData(
      SYNC,
      {
        replace: {
          "/syncId": ""
        }
      },
      { method: "POST", body: JSON.stringify(request) }
    ).then(async response => {
      dispatch(setSyncData(response));
      dispatch(setSyncFlag(true));
      syncInterval = setInterval(getSyncs(response), 1000);
    });
  };
};

//to get syncs
const getSyncs = response => {
  return async (dispatch, store) => {
    await fetchData(
      SYNC,
      {
        replace: {
          syncId: response._id
        }
      },
      { method: "GET" }
    ).then(async res => {
      if (res.status !== "started") {
        clearInterval(syncInterval);
        return res;
      }
    });
  };
};
