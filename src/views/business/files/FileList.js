import React, { useState } from "react";
import { Table, Col, Row } from "reactstrap";
import { ComonIcons } from "../../../contents/commonIcons";
import { connect } from "react-redux";
import moment from "moment";
import {
  deleteAttachment,
  downloadFolder,
  getAttachments
} from "../../../redux/actions/apiAction/filesApi";
import { setParentPath } from "../../../redux/actions";
import { CornerLeftUp } from "react-feather";
import TableLoader from "../../../components/TableLoader/TableLoader";
import { iconSelector } from "../../../constant/fileIcons";
//import { log } from "handlebars";

const FileList = props => {
  const { files } = props;
  const backClicked = () => {
    let currentPath = props.parentPath;
    let changePath = currentPath
      .split("/")
      .splice(0, currentPath.split("/").length - 1)
      .join("/");
    props.setParentPath(changePath);
    props.getAttachments(changePath);
  };

  //table head
  const TableHead = () => {
    return (
      <thead>
        <tr className="" style={{ background: "#f2f2f2" }}>
          <th className="summary-tab-column center-align file-column">File</th>
          <th className="summary-tab-column center-align common-clm">
            Date Added
          </th>
          <th className="summary-tab-column center-align common-clm">Size</th>
          <th className="summary-tab-column center-align common-clm">
            Who Added It
          </th>
          <th className="summary-tab-column center-align common-clm actions">
            Actions
          </th>
        </tr>
        {props.parentPath.split("/").length > 2 ? (
          <tr className="">
            <td className="summary-tab-column center-align file-column folder-back-row">
              <span className="link-hover" onClick={() => backClicked()}>
                <CornerLeftUp size={16} />
              </span>
            </td>
          </tr>
        ) : null}
      </thead>
    );
  };

  /**
   *
   * @param {*} id
   * @param {*} driveid
   * @param {*} idx
   * this function will delete a file from the file list
   */
  const deleteDoc = (id, driveid, idx, item) => {
    props.deleteAttachment(driveid, id, idx, item);
  };

  /**
   *
   * @param {*} name
   * this function will be called when we dig inside a sub folder
   */
  const folderClicked = name => {
    let currentPath = props.parentPath;
    let updatedPath = `${currentPath}/${name}`;
    props.getAttachments(updatedPath);
    props.setParentPath(updatedPath);
  };

  //body row
  const bodyRow = files.map((itm, idx) => {
    return (
      <>
        <tr className="">
          <td className="summary-tab-column center-align file-column">
            {/* TODO: moving through hierarchy */}
            {itm.folder ? (
              <div
                className="d-block c-pointer"
                style={{ width: "fit-content" }}
                onClick={() => folderClicked(itm.name)}
              >
                <div className="d-flex align-items-center">
                  {itm.folder ? (
                    <span className="image-icon mr-1">
                      {ComonIcons.folderPlus}
                    </span>
                  ) : (
                    iconSelector(itm.file.mimeType)
                  )}
                  <span className="content-icon mb-0 file-name">
                    {itm.name}
                  </span>
                </div>
              </div>
            ) : (
              <a
                target="_blank"
                href={itm.folder ? "#" : itm.webUrl}
                style={{ width: "fit-content", display: "block" }}
              >
                <div className="d-block">
                  <div className="d-flex align-items-center">
                    {itm.folder ? (
                      <span className="image-icon mr-1">
                        {ComonIcons.folderPlus}
                      </span>
                    ) : (
                      iconSelector(itm.file ? itm.file.mimeType : "")
                    )}
                    <span className="content-icon mb-0 file-name">
                      {itm.name}
                    </span>
                  </div>
                </div>
              </a>
            )}
          </td>
          <td className="summary-tab-column center-align common-clm">
            {moment(itm.createdDateTime).format("MMMM DD,YYYY")}
          </td>
          <td className="summary-tab-column center-align common-clm">
            {itm.file ? `${Math.round(itm.size / 1024)} KB` : "-"}
          </td>
          <td className="summary-tab-column center-align common-clm">
            {itm.createdBy?.user?.displayName}
          </td>
          <td className="summary-tab-column center-align common-clm actions">
            <ul className="ul-list">
              <li
                className="list-element"
                onClick={() => {
                  itm.folder
                    ? downloadFolder(`${itm.parentReference.driveId}`)
                    : (document.location.href =
                        itm["@microsoft.graph.downloadUrl"]);
                }}
              >
                {ComonIcons.downloadDr}
              </li>
              <li
                className="list-element"
                onClick={e => {
                  var opt = window.confirm("Do you want to delete ?");
                  if (opt) {
                    deleteDoc(
                      itm.id,
                      itm.parentReference?.driveId,
                      idx,
                      itm.folder ? "Folder" : "File"
                    );
                  } else {
                    alert("cancelled");
                  }
                }}
              >
                {ComonIcons.trashCommon}
              </li>
            </ul>
          </td>
        </tr>
      </>
    );
  });

  //table body
  const TableBody = () => {
    return <tbody>{props.tableLoader ? <TableLoader /> : bodyRow}</tbody>;
  };

  return (
    <Row>
      <Col xl="12" lg="12">
        <div className="app-table horizontal-responsive-table">
          <Table bordered responsive className="businessinfo-tbl">
            <TableHead />
            <TableBody />
          </Table>
        </div>
      </Col>
    </Row>
  );
};

const mapStateToProps = state => {
  return {
    parentPath: state.file?.parentPath,
    tableLoader: state.loader?.tableLoader
  };
};

export default connect(mapStateToProps, {
  deleteAttachment,
  setParentPath,
  getAttachments
})(FileList);
