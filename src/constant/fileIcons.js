import React from "react";
import { ComonIcons } from "../contents/commonIcons";
import Csv from "../assets/img/svg/csv.svg";
import Doc from "../assets/img/svg/doc.svg";
import Pdf from "../assets/img/svg/pdf.svg";
import Svg from "../assets/img/svg/svg.svg";
import Xls from "../assets/img/svg/xls.svg";
import Xml from "../assets/img/svg/xml.svg";

/**
 *
 * @param {*} e(mime type of files)
 * @returns it will return an icon according to the mime type of file
 */
export const iconSelector = e => {
  if (
    e === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    return (
      <span className="image-icon mr-1">
        {" "}
        <img src={Xls} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else if (e === "application/json") {
    return <span className="image-icon mr-1">{ComonIcons.edit_lt}</span>;
  } else if (e === "image/jpeg") {
    return <span className="image-icon mr-1">{ComonIcons.jpeg}</span>;
  } else if (e === "image/png") {
    return <span className="image-icon mr-1">{ComonIcons.png}</span>;
  } else if (e === "image/gif") {
    return <span className="image-icon mr-1">{ComonIcons.gif}</span>;
  } else if (
    e ===
      "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
    e === "application/vnd.ms-powerpoint"
  ) {
    return <span className="image-icon mr-1">{ComonIcons.ppt}</span>;
  } else if (e.includes("audio")) {
    return <span className="image-icon mr-1">{ComonIcons.mp3}</span>;
  } else if (e === "application/octet-stream" || e === "application/zip") {
    return <span className="image-icon mr-1">{ComonIcons.zip}</span>;
  } else if (e === "text/plain") {
    return <span className="image-icon mr-1">{ComonIcons.text}</span>;
  } else if (
    e ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    e === "application/msword"
  ) {
    return (
      <span className="image-icon mr-1">
        <img src={Doc} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else if (e === "application/pdf") {
    return (
      <span className="image-icon mr-1">
        <img src={Pdf} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else if (e === "application/vnd.ms-excel") {
    return (
      <span className="image-icon mr-1">
        <img src={Csv} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else if (e === "text/xml" || e === "application/xml-dtd ") {
    return (
      <span className="image-icon mr-1">
        <img src={Xml} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else if (e === "image/svg+xml") {
    return (
      <span className="image-icon mr-1">
        <img src={Svg} alt="" style={{ height: "25px", width: "25px" }} />
      </span>
    );
  } else {
    return <span className="image-icon mr-1">{ComonIcons.imgGallery}</span>;
  }
};
