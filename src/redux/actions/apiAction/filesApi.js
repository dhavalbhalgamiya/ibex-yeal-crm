import { msFetch } from "../../../api/methods";
import { toastr } from "react-redux-toastr";
import { setFiles, deleteFile } from "../business/fileAction";
import { setTableLoader } from "../loader/loaderAction";

/*
  More documentation about MS graph and OneDrive:
  https://docs.microsoft.com/en-us/graph/api/resources/driveitem?view=graph-rest-1.0
  https://docs.microsoft.com/en-us/onedrive/developer/rest-api/concepts/special-folders-appfolder
*/

const ms_root = "https://graph.microsoft.com/v1.0";
const app_root = `${ms_root}/drive/special/approot`;

//function to create directory
export const mkdir = async path => {
  let subpath = path.split("/NewFolder")[0];
  // for (var part of path.split("/")) {
  let part = path.split("/")[2];
  let url = app_root;
  if (subpath) url += `:/${subpath}/${part}`;
  // url += "/children";

  const result = await msFetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: part,
      folder: {},
      "@microsoft.graph.conflictBehavior": "replace"
    })
  });
  if (result.status === 400) {
    throw (await result.json()).error.message;
  }
  return result;
  // }
};

//make directory
export const makeDirectory = async (path, name) => {
  let url = `${app_root}:/${path}/${name}`;
  const result = await msFetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name,
      folder: {},
      "@microsoft.graph.conflictBehavior": "replace"
    })
  });
  if (result.status === 400) {
    throw (await result.json()).error.message;
  }
  return result;
};

//updateName
export const updateName = async (path, name) => {
  let url = `${app_root}:/${path}`;
  const result = await msFetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name
    })
  });
  if (result.status === 400) {
    throw (await result.json()).error.message;
  }
  return result;
};

//to get all attachments
export const getAttachments = (section, path) => {
  return async dispatch => {
    const fields = [
      "id",
      "name",
      "file",
      "folder",
      "size",
      "createdDateTime",
      "lastModifiedDateTime",
      "webUrl",
      "@microsoft.graph.downloadUrl",
      "createdBy",
      "parentReference"
    ];
    const url = `${app_root}:/${section || ""}/${
      path || ""
    }:/children?select=${fields.join(",")}`;

    let result;
    dispatch(setTableLoader(true));
    result = await msFetch(url);
    if (result.status == 404) {
      // debugger
      if (!path) {
        await mkdir(section);
        result = await msFetch(url);
      } else {
        throw "Not found";
      }
    }
    result = await result.json();
    dispatch(setFiles(result.value));
    dispatch(setTableLoader(false));
  };
};

//upload Api to upload file
export const uploadAttachment = async (selectedFile, section /*, path */) => {
  // TODO: path

  const url = `${app_root}:/${section}/${selectedFile.name}:/content`;
  let result = await msFetch(url, {
    method: "PUT",
    headers: { "Content-Type": "text/plain" },
    body: selectedFile
  });
  if ([200, 201].includes(result.status)) {
    result = await result.json();
    toastr.success("File uploaded succeessfully");
    return result;
  }
  toastr.error("File not uploaded!");

  return false;
};

//to upload folder
export const uploadAttacFolder = async (path, file /*, path */) => {
  // TODO: path
  const url = `${app_root}:/${path}:/content`;
  let result = await msFetch(url, {
    method: "PUT",
    headers: { "Content-Type": "text/plain" },
    body: file
  });
  if ([200, 201].includes(result.status)) {
    result = await result.json();
    // toastr.success("Folder uploaded succeessfully");
    return result;
  }
  toastr.error("Folder not uploaded!");

  return false;
};

//to delete Attachment
export const deleteAttachment = (driveid, itemid, idx, item) => {
  return async (dispatch, store) => {
    const url = `${ms_root}/drives/${driveid}/items/${itemid}`;
    const result = await msFetch(url, { method: "DELETE" });

    if (result.status === 204) {
      dispatch(deleteFile(idx));
      toastr.success(`${item} deleted sucessfully`);
      return true;
    }
    toastr.error("Deletion failed!");
  };
};

//download folder
export const downloadFolder = async path => {
  let url = `${ms_root}/me/drives/items/${path}/content`;
  let result = await msFetch(url);
  if ([200, 201].includes(result.status)) {
    result = await result.json();
    return result;
  }
  return false;
};
