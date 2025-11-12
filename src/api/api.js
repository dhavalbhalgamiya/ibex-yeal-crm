import { store } from "../redux/storeConfig/store";

import { history } from "../history";
import { setLoginFlag, setLoginUser } from "../redux/actions/";
import { data } from "jquery";

const axios = require("axios");

const mainUrl = "http://localhost:1337/";

export const api = async (url, data, type) => {
  var res;
  switch (type) {
    case "post":
      await axios({
        method: "post",
        data: data,
        url: url
      })
        .then(function (response) {
          res = response;
        })
        .catch(err => console.log(err));
      break;
    case "get":
      await axios({
        method: "get",
        url: url
      })
        .then(function (response) {
          res = response;
        })
        .catch(err => {
          console.log("Error", err);
        });
      break;
    case "delete":
      await axios({
        method: "delete",
        url: url
      })
        .then(function (response) {
          res = response;
        })
        .catch(err => {
          console.log("Error", err);
        });
      break;
    default:
      return true;
  }
  return res;
};

export const checkData = data => {
  return true;
};
