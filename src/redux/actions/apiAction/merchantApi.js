import { api, getToken } from "../../../api";
import { API_ROOT_URL } from "../../../constant/config";
import {
  SET_MERCHANT_INFO_FOR_GOOGLE,
  SET_MERCHANT_INFO_FOR_MICROSOFT,
  SET_GOOGLE_COUNT,
  SET_MICROSOFT_COUNT
} from "../../storeConfig/type";

// call of merchant api for getting all data
export const merchantApi = (bId,type) => {
    return async (dispatch) => {        
        const tokenData = await getToken();
        const url = `${API_ROOT_URL}/reports/merchant_info?business_id=${bId}&merchant_type=${type}&token=${tokenData.token}`;
        const merchantData = await api(url, {}, "get");  
        if(merchantData){            
            dispatch({
                type: "MERCHANT/MERCHANT_INFO_FOR_GOOGLE",
                payload: { data: merchantData.data }
              });
              if(type==='bing'){
              dispatch({
                type: "MERCHANT/MERCHANT_INFO_FOR_MICROSOFT",
                payload: { data: merchantData.data }
              });
            }
            // code for goolge count
              if(type === 'adword'){
                let s=0;
                merchantData.data.payload && merchantData.data.payload.products.map((i)=>{
                  s+=parseInt(i.statistics.active)
                });            
                dispatch({
                  type: "MERCHANT/GOOGLE_COUNT",
                  payload: { data: s }
                });
              }           
            }
            //code for microsoft count
             if(type==='bing'){
              let count=0;
              merchantData.data.payload && merchantData.data.payload.catalogs.map((i)=>{
                count+=parseInt(i.publishedCount)
                });            
                dispatch({
                  type: "MERCHANT/MICROSOFT_COUNT",
                  payload: { data: count }
                });
            }
    }  
};
