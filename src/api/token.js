import { API_ROOT_URL, LOCAL_STORAGE_TOKEN } from "../constant/config";
import { CREATE_TOKEN, VALIDATE_TOKEN } from "../constant/endPoints";
import { api } from "./api";

export const getToken = async (needValidation = false) => {
  let maybeToken;

  try {
    maybeToken = JSON.parse(localStorage.getItem(LOCAL_STORAGE_TOKEN));
  } catch {
    maybeToken = null;
  }

  if (maybeToken && needValidation) {
    const tokenIsValid = await validateToken(maybeToken);

    if (!tokenIsValid) {
      maybeToken = null;
    }
  }

  if (maybeToken) {
    return maybeToken;
  }

  maybeToken = await createToken();
  if (!maybeToken) {
    throw new Error("Token creation failed");
  }
  localStorage.setItem(LOCAL_STORAGE_TOKEN, JSON.stringify(maybeToken));
  return maybeToken;
};

const createToken = async () => {
  const path = `${API_ROOT_URL}/${CREATE_TOKEN}`;
  //   const { json } = await apiCall(path, { method });
  const json = await api(path, {}, "post");
  if (json.status === 200) {
    return json.data.payload;
  }
  return false;
};

export const validateToken = async token => {
  const path = `${API_ROOT_URL}/${VALIDATE_TOKEN}?token=${token.token}`;
  const json = await api(path, {}, "get");
  return json.data.ok;
};
