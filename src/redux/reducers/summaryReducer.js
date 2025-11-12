import { 
  DETAILS_DATA,DETAILS_JSON_DATA
 } from "../storeConfig/type"

  
const initState = {
    sumdetdata:[],
    jsondata:[]
  };
export const summaryReducer = (state=initState , action) => {
    // console.log(action.type);
    switch (action.type) {
    case DETAILS_DATA: {
        // console.log(action);
        return { ...state, sumdetdata: action.payload.data }
      }
      case DETAILS_JSON_DATA: {
        return { ...state, jsondata: action.data.payload }
      }
      default: {
        return state
      }
      }
}