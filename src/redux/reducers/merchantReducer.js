import { 
  MERCHANT_INFO_FOR_GOOGLE,
  MERCHANT_INFO_FOR_MICROSOFT,
  GOOGLE_COUNT,
  MICROSOFT_COUNT,
 } from "../storeConfig/type"

  
const initState = {
    businessId: "",
    merchantInfoForGoogle:[],
    merchantInfoForMicro:[],
    googleValue:0,
    microsoftValue:0
  };
export const merchantReducer = (state=initState , action) => {
    switch (action.type) {
    case MERCHANT_INFO_FOR_GOOGLE: {
        return { ...state, merchantInfoForGoogle: action.payload.data.payload }
      }
      case MERCHANT_INFO_FOR_MICROSOFT: {
        return { ...state, merchantInfoForMicro: action.payload.data.payload }
      }
      case GOOGLE_COUNT: {
        return { ...state, googleValue: action.payload.data }
      }
      case MICROSOFT_COUNT: {
        return { ...state, microsoftValue: action.payload.data }
      }
      default: {
        return state
      }
    }
  }
  