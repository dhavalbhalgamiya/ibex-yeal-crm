import { API_ROOT_URL } from "../../constant/config";
import { getToken } from "../token";
import { api } from "../api";
export const snakeCase = string => {
  if (!string) return string;

  if (!string.match(/^[a-z][a-zA-Z0-9]+$/)) {
    return string;
  }
  return string
    .split(/\B(?=[A-Z])/)
    .map(word => word.toLowerCase())
    .join("_");
};
export const getTermsFilters = filters => {
  let resultString = "";
  for (const filter in filters) {
    if ({}.hasOwnProperty.call(filters, filter)) {
      if (
        [
          "impressions",
          "clicks",
          "cpc",
          "ctr",
          "cost",
          "cpa",
          "conversions"
        ].indexOf(filter) > -1 &&
        filters[filter][1]
      ) {
        resultString = `${resultString}&${filter}__${filters[filter][0]}=${filters[filter][1]}`;
      } else if (filter === "conversionValue" && filters[filter][1]) {
        resultString = `${resultString}&conversion_value__${filters[filter][0]}=${filters[filter][1]}`;
      } else if (filter === "status") {
        resultString = `${resultString}&status=${filters[filter]}`;
      } else if (filter === "service") {
        resultString = `${resultString}&service=${JSON.stringify(
          filters[filter]
        )}`;
      } else if (filter === "termWordCount") {
        resultString = `${resultString}&term_word_count=${JSON.stringify(
          filters[filter]
        )}`;
      } else if (filter === "googleAdsPresence" && filters[filter]) {
        resultString = `${resultString}&google_ads_presence=${filters[filter]}`;
      } else if (filter === "bingAdsPresence" && filters[filter]) {
        resultString = `${resultString}&bing_ads_presence=${filters[filter]}`;
      } else if (filter === "term" && filters[filter]) {
        resultString = `${resultString}&term=${filters[filter]}`;
      } else if (filter === "calculated" && filters[filter]) {
        resultString = `${resultString}&calculated=${filters[filter]}`;
      } else if (filter === "campaignNames" && filters[filter][0]) {
        resultString = `${resultString}&campaign_names=${JSON.stringify(
          filters[filter][0]
        )}`;
      } else {
      }
    }
  }

  return resultString;
};
export const apiCall = async (path, { ...params }) => {
  const response = await fetch(path, { ...params });
  const json = await response.json();
  const code = response.status;

  return { json, code };
};
export const getBlob = response => {
  return new Promise((resolve, reject) => {
    const disposition = response.headers.get("content-disposition");
    response
      .blob()
      .then(blob =>
        resolve({
          blob: new Blob([blob], { type: disposition }),
          code: response.status,
          disposition,
          type: response.headers.get("content-type")
        })
      )
      .catch(reject);
  });
};
export const blobCall = async (path, { ...params }) => {
  const result = await fetch(path, { ...params }).then(getBlob);
  return result;
};
export const fetchData = async (endpoint, args, params, auth) => {
  let url;
  if (typeof endpoint === "object" && endpoint !== null) {
    url = endpoint.url;
  } else {
    url = endpoint;
  }
  params = params || {};
  args = args || {};
  endpoint = endpoint || {};

  const method = params.method || endpoint.method || "GET";

  if (auth === undefined || auth) {
    args.token = (await getToken()).token;
  }

  if (args && args.replace) {
    Object.entries(args.replace).forEach(([k, v]) => {
      url = url.replace(k, v || "");
    });
    delete args.replace;
  }

  if (params === undefined) params = {};

  if (params.body && typeof params.body !== "string") {
    params.body = JSON.stringify(params.body);
  }

  let path;
  if (url.match(/^http/) === null) {
    path = `${API_ROOT_URL}/${url.replace(/^\//, "")}?`;
  } else {
    path = `${url}?`;
  }
  path += Object.entries(args).reduce((res, param) => {
    if (res) res += "&";
    return `${res}${param[0]}=${param[1] || ""}`;
  }, "");

  const { json } = await apiCall(path, { ...params, method });

  if (json.ok) {
    return json.payload;
  }
  if (json.error) {
    console.log(json.error);
    throw Error(json.error);
  }

  return null;
};
export const buildQueryPath = (inputParams, ensurePage = true) => {
  if (inputParams === undefined) {
    return "";
  }
  const {
    order,
    orderKey,
    order_key,
    filters,
    ...params // eslint-disable-line camelcase
  } = deepKeysMap(inputParams, snakeCase);

  if (ensurePage) {
    params.page = params.page || 1;
  }
  // eslint-disable-next-line camelcase
  params.ordering = buildOrderingParam(order, orderKey || order_key);

  return buildQueryParams({ ...params, ...buildFilterParams(filters) });
};
export const deepKeysMap = (input, func) => {
  let obj = input;
  if (obj && obj.toJSON) {
    // moment and MST nodes
    obj = obj.toJSON();
  }

  if (Array.isArray(obj)) {
    return obj.map(item => deepKeysMap(item, func));
  }
  if (obj == null || typeof obj !== "object") {
    return obj;
  }

  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [func(k), deepKeysMap(v, func)])
  );
};
export const buildOrderingParam = (order, orderKey) => {
  if (orderKey) {
    const sign = order === "descend" ? "-" : "";
    return `${sign}${snakeCase(orderKey)}`;
  }
  return null;
};
export const buildFilterParams = (filters = {}) => {
  const coll = {};
  Object.entries(filters).forEach(([key, filter]) => {
    if (filter.length === 2) {
      const [op, num] = filter;
      coll[`${key}__${op}`] = num;
    } else {
      const [query] = filter;
      coll[`${key}`] = query;
    }
  });
  return coll;
};

export const buildQueryParams = params => {
  Object.entries(params)
    .filter(([, value]) => value != null)
    .map(([key, value]) =>
      !Array.isArray(value)
        ? `${key}=${encodeURIComponent(value)}`
        : value.map(item => `${key}=${encodeURIComponent(item)}`).join("&")
    )
    .join("&");
};
