/**
 * @description SQRReducer handle state for SQR
 */

import {
  SQR_STANDARD,
  SQR_SCORE_METRICS,
  SQR,
  SQR_NGRAM,
  SQR_SYNC_DATA,
  SQR_SYNC_FLAG,
} from '../../storeConfig/type';

const initState = {
  sqrStandard: {},
  sqrScoreMetrics: {},
  sqr: {},
  ngram: {},
  syncData: { refreshDate: new Date() },
  syncFlag: false,
};

const sqrReducer = (state = initState, action) => {
  switch (action.type) {
    case SQR_STANDARD:
      return {
        ...state,
        sqrStandard: action.payload.data,
      };
    case SQR_SCORE_METRICS:
      return {
        ...state,
        sqrScoreMetrics: action.payload.data,
      };
    case SQR:
      return {
        ...state,
        sqr: action.payload.data,
      };
    case SQR_NGRAM:
      return {
        ...state,
        ngram: action.payload.data,
      };
    case SQR_SYNC_DATA:
      return {
        ...state,
        syncData: { ...action.payload.data, refreshDate: new Date() },
      };
    case SQR_SYNC_FLAG:
      return {
        ...state,
        syncFlag: action.payload.data,
      };
    default:
      return { ...state };
  }
};

export default sqrReducer;
