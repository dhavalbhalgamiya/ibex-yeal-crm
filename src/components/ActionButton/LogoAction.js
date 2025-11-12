import React from "react";
import { Download, Trash2, Eye } from "react-feather";
import Axios from "axios";
import fileDownload from "js-file-download";

const LogoAction = ({ url, trashClicked }) => {
  const downloadFile = () => {
    try {
      return url.split("media/images/logo/")[1];
    } catch (error) {
      return "image.jpg";
    }
  };

  const getUrl = () => {
    if (url.includes("base64")) {
      let newUrl = url;
      var image = new Image();
      image.src = newUrl;
      var w = window.open("");
      w.document.write(image.outerHTML);
      return false;
    }
    return url;
  };

  const download = (url, filename) => {
    Axios.get(url, {
      responseType: "blob"
    }).then(res => {
      fileDownload(res.data, filename);
    });
  };

  return (
    <div className="logo-action">
      <ul className="logo-action-wrapper">
        <li
          className="logo-action-list-element"
          onClick={() => {
            let url = getUrl();
            if (url) {
              window.open(url, "_blank");
            }
          }}
        >
          <Eye />
        </li>
        <li
          className="logo-action-list-element"
          onClick={() => download(url, "image.jpg")}
        >
          <Download />
        </li>
        <li className="logo-action-list-element" onClick={trashClicked}>
          <Trash2 />
        </li>
      </ul>
    </div>
  );
};

export default LogoAction;
