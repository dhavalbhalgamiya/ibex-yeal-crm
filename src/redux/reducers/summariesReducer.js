// reducer for dashboard data

import { DASHBOARD_DATA, SCORES } from "../storeConfig/type";

const initState = {
  dashboardData: {
    results: [],
    pagination: {}
  },
  scores: []
};
export const summariesReducer = (state = initState, action) => {
  switch (action.type) {
    case DASHBOARD_DATA: {
      return { ...state, dashboardData: action.payload.data };
    }
    case SCORES: {
      return { ...state, scores: action.payload.data };
    }
    default: {
      return state;
    }
  }
};
