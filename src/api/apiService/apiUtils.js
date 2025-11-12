import * as Cookies from 'tiny-cookie';

export const camelCase = (string) => {
  if (!string.match(/^[a-z][a-z0-9_]+$/)) {
    return string;
  }
  return string
    .split(/_/)
    .map((word, index) =>
      index === 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join('');
};

// Lodash snakeCase puts `_` before and after numbers. For example, p256dh is converted to p_256_dh.
export const snakeCase = (string) => {
  if (!string) return string;

  if (!string.match(/^[a-z][a-zA-Z0-9]+$/)) {
    return string;
  }
  return string
    .split(/\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('_');
};

export function getCSRFToken() {
  return Cookies.get('csrftoken');
}

export function getJSONWithCode(response) {
  return new Promise((resolve, reject) => {
    const { headers } = response;
    const contentLength =
      headers.has('content-length') && headers.get('content-length');
    if (response.status === 204 || contentLength === '0') {
      resolve({ json: undefined, code: response.status });
      return;
    }
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    if (!isJson && response.status === 500) {
      reject(Error('Error on server'));
      return;
    }

    if (isJson) {
      response
        .json()
        .then((json) => resolve({ json, code: response.status }))
        .catch(reject);
    } else {
      response
        .blob()
        .then((blob) => resolve({ blob, code: response.status }))
        .catch(reject);
    }
  });
}

export function fetchJSON(path, { method: reqMethod, body, signal } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const method = reqMethod || (body ? 'POST' : 'GET');

  if (method !== 'GET') {
    headers['X-CSRFToken'] = getCSRFToken();
  }
  const params = {
    headers,
    method,
    signal,
    body: body && JSON.stringify(body),
  };
  return fetch(path, params).then(getJSONWithCode);
}

const fetchDebounceCancels = {};
export function fetchJSONDebounced(path, query, wait, options) {
  const cancelPrevious = fetchDebounceCancels[path];
  if (cancelPrevious) cancelPrevious();
  const url = `${path}?${query}`;
  return new Promise((resolve, reject) => {
    const previousTimer = setTimeout(() => {
      fetchJSON(url, options).then(
        (res) => {
          /* eslint-disable-next-line no-use-before-define */
          if (fetchDebounceCancels[path] === cancel) {
            resolve(res);
          }
        },
        (err) => {
          /* eslint-disable-next-line no-use-before-define */
          if (fetchDebounceCancels[path] === cancel) {
            reject(err);
          }
        }
      );
    }, wait);
    const cancel = () => {
      clearTimeout(previousTimer);
      resolve({});
    };
    fetchDebounceCancels[path] = cancel;
  });
}

export function getBlob(response) {
  return new Promise((resolve, reject) => {
    const disposition = response.headers.get('content-disposition');
    response
      .blob()
      .then((blob) =>
        resolve({
          blob: new Blob([blob], { type: disposition }),
          code: response.status,
          disposition,
          type: response.headers.get('content-type'),
        })
      )
      .catch(reject);
  });
}

export function uploadFile(path, file, { method } = { method: 'PUT' }) {
  const headers = { 'X-CSRFToken': getCSRFToken() };
  const formData = new FormData();
  formData.append('file', file);
  const params = { headers, method, body: formData };
  return fetch(path, params).then(getBlob);
}

export function fetchDelete(path) {
  const headers = {
    'Content-Type': 'application/json',
    'X-CSRFToken': getCSRFToken(),
  };
  const params = {
    headers,
    method: 'DELETE',
  };
  return fetch(path, params);
}

// ===================== PATH UTILS ==============================================================

function buildOrderingParam(order, orderKey) {
  if (orderKey) {
    const sign = order === 'descend' ? '-' : '';
    return `${sign}${snakeCase(orderKey)}`;
  }
  return null;
}

function buildFilterParams(filters = {}) {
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
}

export const buildQueryParams = (params) =>
  Object.entries(params)
    .filter(([, value]) => value != null)
    .map(([key, value]) =>
      !Array.isArray(value)
        ? `${key}=${encodeURIComponent(value)}`
        : value.map((item) => `${key}=${encodeURIComponent(item)}`).join('&')
    )
    .join('&');

function deepKeysMap(input, func) {
  let obj = input;
  if (obj && obj.toJSON) {
    // moment and MST nodes
    obj = obj.toJSON();
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepKeysMap(item, func));
  }
  if (obj == null || typeof obj !== 'object') {
    return obj;
  }

  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [func(k), deepKeysMap(v, func)])
  );
}

export function buildQueryPath(inputParams, ensurePage = true) {
  if (inputParams === undefined) {
    return '';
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
}

export function updateQuery(query, update) {
  if (!update) return query;
  const updates = Object.entries(update);
  const newQuery = { ...query };
  for (let i = 0; i < updates.length; i += 1) {
    const [path, value] = updates[i];
    const segments = path.split('.');
    const lastSegment = segments.pop();
    let obj = newQuery;
    segments.forEach((segment) => {
      obj[segment] = Array.isArray(obj[segment])
        ? obj[segment].slice()
        : { ...obj[segment] };
      obj = obj[segment];
    });
    obj[lastSegment] = value;
  }
  return newQuery;
}

export const apiCall = async (path, { ...params }) => {
  const response = await fetch(path, { ...params });
  const json = await response.json();
  const code = response.status;

  return { json, code };
};

export const blobCall = async (path, { ...params }) => {
  const result = await fetch(path, { ...params }).then(getBlob);
  return result;
};

export const LOCAL_STORAGE_TOKEN = 'LOCAL_STORAGE_TOKEN';
export const API_ROOT_IP = 'https://api-dev.yaelconsulting.com';
export const API_ROOT_URL = `${API_ROOT_IP}/public_api`;
export const IMAGE_ROOT_URL = 'https://ibex-dev.yaelconsulting.com';
