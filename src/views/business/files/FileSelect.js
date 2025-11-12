import React, { useState } from "react";
import {
  Col,
  Row,
  ButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
import DropzoneBasic from "../../../extensions/dropzone/DropzoneBasic";
import { ComonIcons } from "../../../contents/commonIcons";
import { Plus } from "react-feather";
import { connect } from "react-redux";
import CompModal from "../../../components/CompModal/CompModal";
import {
  getAttachments,
  makeDirectory,
  uploadAttacFolder,
  uploadAttachment
} from "../../../redux/actions/apiAction";
import { addFile } from "../../../redux/actions";
import { toastr } from "react-redux-toastr";

const FileSelect = props => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [modal, setModal] = useState(false);
  const [folderName, setFolderName] = useState("");
  const { businessId, files } = props;
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleModal = () => {
    setModal(!modal);
  };

  // This function will be called when folder name is changed.this function will set new folder name to state
  const folderNameChange = e => {
    let val = e.target.value;
    setFolderName(val);
  };

  // This function will call createfolder function.this function will be called when the user will enter a folder name and then click on submit button
  const saveFolder = () => {
    createFolder(`${props.parentPath}`, folderName);
    toggleModal();
  };

  // this function will be called to close to modal.this will be set the folder name state to null
  const cancelModal = () => {
    toggleModal();
    setFolderName("");
  };

  // this function will be called to upload data to ms graph
  const upload = async i => {
    let attachment = await uploadAttachment(
      i[0],
      `${props.parentPath}` /*, path */
    );
    if (attachment) {
      props.addFile(attachment);
    }
    setDropdownOpen(false);
  };

  // this function will be called to create a folder with a specific name on ms graph
  const createFolder = async (path, name) => {
    let directory = await makeDirectory(path, name);
    if (directory.status === 200 || directory.status === 201) {
      props.getAttachments(`business/${props.businessId}`);
      toastr.success("Folder created successfully");
      setToggle(true);
      setFolderName("");
    }
  };

  // this function will be called to upload a folder on ms graph
  const folderChange = async e => {
    let path = e.target.files[0].webkitRelativePath.split("/")[0];
    let folder = e.target.files;
    for (const file in folder) {
      if (file !== "length" && file !== "item") {
        let selectedFile = folder[file];
        let path = `${props.parentPath}/${folder[file].webkitRelativePath}`;
        uploadAttacFolder(path, selectedFile);
      }
    }
    await props.getAttachments(props.parentPath);
    toastr.success("Folder uploaded succeessfully");

    // uploadAttacFolder(e.target.files, path);
  };

  // this function will be called when  file is changed in the input box.this function will call upload vfunction and will pass the file to upload it
  const fileChange = e => {
    upload(e.target.files);
  };
  return (
    <Row className="justify-content-center">
      <Col xl="8" lg="7" md="6" sm={{size:'12',order:'2'}} xs={{size:'12',order:'2'}}  >
        <DropzoneBasic fileSelected={i => upload(i)} />
      </Col>
      <Col xl="4" lg="5" sm={{size:'12',order:'1'}} xs={{size:'12',order:'1'}} className="text-right file-add-cls">
        <ButtonDropdown
          isOpen={dropdownOpen}
          toggle={toggleDropdown}
          className="mb-2 mb-lg-0"
        >
          <DropdownToggle color="primary" className="drop-btn-custom drop-padding-btn">
            {/* <Plus size={14} className="icon-btn" /> */}
            <svg className="icon-btn" width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.2447 7.54688H8.55191V13.4531C8.55191 13.7552 8.27447 14 7.9322 14C7.58994 14 7.3125 13.7552 7.3125 13.4531V7.54688H0.619703C0.277441 7.54688 0 7.30204 0 7C0 6.69796 0.277441 6.45312 0.619703 6.45312H7.3125V0.546875C7.3125 0.244836 7.58994 0 7.9322 0C8.27447 0 8.55191 0.244836 8.55191 0.546875V6.45312H15.2447C15.587 6.45312 15.8644 6.69796 15.8644 7C15.8644 7.30204 15.587 7.54688 15.2447 7.54688Z" fill="white"/>
            </svg>

            Add New
          </DropdownToggle>
          <DropdownMenu>
            <DropdownItem
              toggle={toggle}
              tag="a"
              onClick={() => setModal(true)}
            >
              <span className="drp-link-icon">{ComonIcons.createFolder}</span>{" "}
              Create Folder
            </DropdownItem>
            <DropdownItem
              tag="span"
              className="file-main-trigger"
              toggle={toggle}
            >
              <input
                type="file"
                className="p-0"
                onChange={e => fileChange(e)}
                onClick={e => e.target.value === null}
                style={{ opacity: "0" }}
              />
              <div className="above-portion p-0">
                <span className="drp-link-icon">{ComonIcons.uploadFile}</span>{" "}
                Upload File
              </div>
            </DropdownItem>
            <DropdownItem
              tag="span"
              className="file-main-trigger"
              toggle={false}
            >
              <input
                type="file"
                directory=""
                webkitdirectory=""
                className="p-0"
                onChange={e => folderChange(e)}
                onClick={e => e.target.value === null}
                style={{ opacity: "0" }}
              />
              <div className="above-portion p-0">
                <span className="drp-link-icon">{ComonIcons.folderUp}</span>{" "}
                Upload Folder
              </div>
            </DropdownItem>
          </DropdownMenu>
        </ButtonDropdown>
      </Col>
      <CompModal
        modalt={modal}
        toggleModal={toggleModal}
        toggleheader="Create new folder"
        labelname="Folder name"
        onChange={e => folderNameChange(e)}
        inpvalue={folderName}
        saveclick={() => saveFolder()}
        cancelclick={() => cancelModal()}
      ></CompModal>
    </Row>
  );
};

const mapStateToProps = state => {
  return {
    files: state.file?.files,
    businessId: state.business?.businessId,
    parentPath: state.file?.parentPath
  };
};

export default connect(mapStateToProps, { addFile, getAttachments })(
  FileSelect
);
