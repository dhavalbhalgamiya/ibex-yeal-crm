import React from "react";
import { ComonIcons } from "../contents/commonIcons";
import { store } from "../redux/storeConfig/store";
import userImg from "../assets/img/portrait/small/avatar-s-9.jpg";
import { API_ROOT_IP } from "./config";
export const BUSSINES_TYPES = [
  { label: "E-Commerce", value: "ecommerce" },
  { label: "Lead Generation", value: "leadgen" },
  { label: "Both", value: "both" }
];
export const SELECT_OPTIONS_ARROW = [
  { value: "gt", label: ">" },
  { value: "lt", label: "<" },
  { value: "gte", label: "≥" },
  { value: "lte", label: "≤" }
];
export const SELECT_OPTIONS_ADS = [
  { value: "", label: ComonIcons.dashed },
  { value: "true", label: ComonIcons.True },
  { value: "false", label: ComonIcons.closeDek }
];
export const TH_VALUES = [
  "Imp",
  "Clicks",
  "CPC",
  "CTR",
  "Cost",
  "Conv.",
  "CPA",
  "Value",
  "Count"
];

export const SELECT_OPTIONS_INDEX = [
  { value: "", label: ComonIcons.dashed },
  {
    value: "increase_ctr",
    label: (
      <>
        <div className="d-flex align-items-center justify-content-between">
          <span className="font-weight-normal h5 ib-tx-fifth mb-0">CTR</span>
          <span className="sort-arrow-with-svg">
            {ComonIcons.UpArrowSort}
          </span>{" "}
        </div>
      </>
    ),
    icon: ComonIcons.UpArrowSort
  },
  {
    value: "cut_down_costs",
    label: (
      <>
        <div className="d-flex align-items-center justify-content-between">
          <span className="font-weight-normal h5 ib-tx-fifth mb-0">Costs</span>
          <span className="sort-arrow-with-svg">
            {ComonIcons.DownArrowSort}
          </span>{" "}
        </div>
      </>
    ),
    icon: ComonIcons.DownArrowSort
  }
];

export const getMangerUsers = users =>
  users.map(i => {
    return {
      value: i._id,
      label: (
        <div className="input-with-image">
          <div className="img-wrapper" style={{}}>
            <img
              src={
                i.image_small
                  ? `${API_ROOT_IP}/media/${i.image_small}`
                  : userImg
              }
              alt="1233"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          {i.first_name + " " + i.last_name}
        </div>
      )
    };
  });

export const monthsOptions = () => {
  let monthsData = [];
  var d = new Date();
  var months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  for (var i = 0; i < 6; i++) {
    let data = new Date(d.getFullYear(), d.getMonth() - i, 1);
    monthsData.push({
      value:
        data.toLocaleDateString("en-US", { year: "numeric" }) +
        "-" +
        parseInt(data.getMonth() + parseInt(1)),
      label:
        months[data.getMonth()] +
        "-" +
        data.toLocaleDateString("en-US", { year: "numeric" })
    });
  }
  return monthsData;
};
