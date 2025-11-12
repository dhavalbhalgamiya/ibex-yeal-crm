import { PHONE, URLREG, EMAILREG, DIGIT,DECIMAL_DIGIT } from "../constant/regex";

export const isPhone = val => {
  if (PHONE.test(val)) {
    return true;
  }
  return false;
};

export function isUrlValid(userInput) {
  var res = userInput.match(URLREG);
  if (res == null) return false;
  else return true;
}

export function validateEmail(email) {
  return EMAILREG.test(String(email).toLowerCase());
}

export function validateNum(val) {
  return DIGIT.test(val);
}

export function validateDigit(val) {
  return DECIMAL_DIGIT.test(val);
}
