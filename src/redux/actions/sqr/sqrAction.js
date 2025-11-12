import {
  SQR_STANDARD,
  SQR_SCORE_METRICS,
  SQR,
  SQR_NGRAM,
  SQR_SYNC_DATA,
  SQR_SYNC_FLAG,
} from '../../storeConfig/type';

//to set the login user global state.
export const setSqrStandard = (value) => {
  return {
    type: SQR_STANDARD,
    payload: { data: value },
  };
};

export const setSqrScoreMetrics = (value) => {
  return {
    type: SQR_SCORE_METRICS,
    payload: { data: value },
  };
};
export const setSqr = (value) => {
  return {
    type: SQR,
    payload: { data: value },
  };
};
export const setNGram = (value) => {
  return {
    type: SQR_NGRAM,
    payload: { data: value },
  };
};
export const setSyncData = (value) => {
  return {
    type: SQR_SYNC_DATA,
    payload: { data: value },
  };
};
export const setSyncFlag = (value) => {
  return {
    type: SQR_SYNC_FLAG,
    payload: { data: value },
  };
};
