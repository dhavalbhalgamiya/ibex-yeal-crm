import { api, getToken } from "../../../api";
import { toastr } from "react-redux-toastr";

//constants
import { API_ROOT_URL } from "../../../constant/config";
import { SYNCS } from "../../../constant/endPoints";

//to process synchronization.
const syncProcess = async (syncId, token) => {
  let syncUrl = `${API_ROOT_URL}/${SYNCS}/${syncId}?token=${token}`;
  const syncProcess = await api(syncUrl, {}, "get");
  if (syncProcess.data.ok) {
    return syncProcess.data.payload.status;
  }
};

// call syncApi till status is started
export const syncApi = async reqData => {
  const tokenData = await getToken();
  let url = `${API_ROOT_URL}/${SYNCS}?token=${tokenData.token}`;
  const sync = await api(url, reqData, "post");
  if (sync.data.ok) {
    let syncId = sync.data.payload._id;
    let status = "started";
    while (status === "started") {
      status = await syncProcess(syncId, tokenData.token);
    }
    toastr.success("Synchronized successfully");
    return true;
  }
  return false;
};
