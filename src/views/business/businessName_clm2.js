import React, { useState } from "react";
import { ComonIcons } from "../../contents/commonIcons";
import { ChevronDown } from "react-feather";
import { API_ROOT_IP } from "../../constant/config";
// import userImg from "../../assets/img/portrait/small/avatar-s-1.jpg";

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
  bsicon,
  modelname
}) => {
  let bsimg = "";
  if (data) {
    bsimg = data.image_small;
  }
  return (
    <div
      className={`d-inline-flex align-items-center  user-image-dashboard ${bi_cls}`}
    >
      {modelname == "business" || modelname == "Business" ? (
        <>
          {" "}
          {soacialIcons ? (
            <div
              className={`user-image rounded-0 ${user_image_blk} ${
                !edit_block ? "d-none" : ""
              }`}
            ></div>
          ) : (
            <>
              <img
                src={`${API_ROOT_IP}/media/${bsimg}`}
                // src={require("../../../assets/img/portrait/small/avatar-s-1.jpg")}
                alt="avatar"
                style={{ maxWidth: "40px" }}
                // className="img-fluid"
              />

              <div className="user-content">
                <h5
                  className={`text-type mb-0 ${name_cls} ${
                    route ? "c-pointer" : ""
                  }`}
                >
                  {" "}
                  {data && data.name ? data.name : ""}
                </h5>
              </div>
            </>
          )}
          <div className={`action-block ml-auto ${ac_block}`}>
            <ul className="action-wrapper">
              <li className="action-element" onClick={actionIconClick}>
                {ComonIcons.edit_lt}
              </li>
              <li className="action-element">{ComonIcons.send}</li>
            </ul>
          </div>
        </>
      ) : (
        <>
          {soacialIcons ? (
            <div
              className={`user-image rounded-0 ${user_image_blk} ${
                !edit_block ? "d-none" : ""
              }`}
            >
              <span className={`social-icons ${social_cls}`}>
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
                  src={`${API_ROOT_IP}/media/${bsimg}`}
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
                >
                  {" "}
                  {data && data.name ? data.name : ""}
                </h5>
              </div>
            </>
          )}

          <div className={`action-block with-margin ml-auto ${ac_block}`}>
            <ul className="action-wrapper">
              <li className="action-element" onClick={actionIconClick}>
                {ComonIcons.newplus}
              </li>
              {bsicon ? (
                <li className="action-element">{ComonIcons.send}</li>
              ) : (
                ""
              )}
            </ul>
          </div>
          <div className={`action-block with-margin ml-auto ${plus_block}`}>
            <ul className="action-wrapper">
              <li className="action-element" onClick={actionIconClick}>
                {ComonIcons.newplus}
              </li>
            </ul>
          </div>
          <div className={`action-block with-margin ml-auto ${edit_block}`}>
            <ul className="action-wrapper">
              <li className="action-element" onClick={actionIconClick}>
                {actionIcon}
              </li>
            </ul>
          </div>
        </>
      )}
      {/* <div className={`drp-click ${drp_click_blk} `}>
        <ChevronDown size={25} onClick={ceveronLeftClicked} />
      </div> */}
    </div>
  );
};

export default businessName_clm;
