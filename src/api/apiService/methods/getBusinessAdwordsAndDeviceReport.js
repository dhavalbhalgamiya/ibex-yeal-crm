import apiEndpoints from "../apiEndpoints";
import { blobCall, API_ROOT_URL } from "../apiUtils";

const getBusinessAdwordsAndDeviceReport = async (
  tokenData,
  businessId,
  reportType = "adwords_report"
) => {
  const { url, method } = apiEndpoints.businesses.adwordsAndDeviceReport;

  const path =
    `${API_ROOT_URL}/${url.replace("reportType", reportType)}` +
    `?token=${tokenData.token}&business_id=${businessId}`;

  const { blob } = await blobCall(path, { method });
  return blob;
};

export default getBusinessAdwordsAndDeviceReport;
