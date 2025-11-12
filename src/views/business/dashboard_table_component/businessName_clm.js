import React, { useState, useEffect } from "react";
import { ComonIcons } from "../../../contents/commonIcons";
import { ChevronDown } from "react-feather";
import { API_ROOT_IP } from "../../../constant/config";
import userImg from "../../../assets/img/portrait/small/avatar-s-9.jpg";
import ReactTooltip from "react-tooltip";

const businessName_clm = ({
  bi_cls,
  soacialIcons,
  social_cls,
  name_cls,
  ac_block,
  plus_block,
  user_image_blk,
  drp_click_blk,
  plus_click,
  toggle,
  data,
  actionIcon,
  actionIconClick,
  edit_block,
  route,
  modelType
}) => {
  return (
    <div className={`d-flex align-items-center ${bi_cls}`}>
      {/* <div className={`drp-click ${drp_click_blk} `}>
        <ChevronDown size={25} onClick={ceveronLeftClicked} />
      </div> */}

      {soacialIcons ? (
        <div
          className={`user-image rounded-0 ${user_image_blk} ${
            !edit_block ? "d-none" : ""
          }`}
        >
          <span className={`social-icons ${social_cls}`} data-tip={data.name}>
            <img src={soacialIcons} alt="" className="img-fluid" />
            {/* {soacialIcons} */}
          </span>
        </div>
      ) : (
        <>
          <div
            className={`user-image ${user_image_blk} ${
              !edit_block ? "d-none" : ""
            }`}
          >
            <img
              src={
                data && data.image_small
                  ? `${API_ROOT_IP}/media/${data.image_small}`
                  : require("../../../assets/img/portrait/small/avatar-s-1.jpg")
              }
              onError={e => {
                e.target.onError = null;
                e.target.src = userImg;
              }}
              // src={require("../../../assets/img/portrait/small/avatar-s-1.jpg")}
              alt="avatar"
              className="img-fluid"
            />
          </div>

          <div className="user-content">
            <h5
              className={`text-type mb-0 ${name_cls} ${
                route ? "c-pointer" : ""
              }`}
              onClick={route}
              data-tip={
                modelType
                  ? modelType === "business" || modelType === "business_group"
                    ? ""
                    : data.name
                  : ""
              }
            >
              {" "}
              {data && data.name ? data.name : ""}
            </h5>
          </div>
        </>
      )}

      <div className={`action-block with-margin ml-auto ${ac_block}`}>
        <ul className="action-wrapper">
          <li
            className="action-element"
            onClick={actionIconClick}
            data-tip="Set Channel Budget"
          >
          {actionIcon}
          </li>
          <li className="action-element" data-tip="Open all Accounts">
            {ComonIcons.send}
          </li>
          <ReactTooltip />
        </ul>
      </div>
      <div className={`action-block with-margin ml-auto ${plus_block}`}>
        <ul className="action-wrapper">
          <li
            className="action-element"
            onClick={actionIconClick}
            data-tip="Create Group"
          >
            {ComonIcons.newplus}
          </li>
        </ul>
      </div>
      <div className={`action-block with-margin ml-auto ${edit_block}`}>
        <ul className="action-wrapper">
          <li
            className="action-element"
            onClick={actionIconClick}
            data-tip="Edit Group"
          >
            {actionIcon}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default businessName_clm;
