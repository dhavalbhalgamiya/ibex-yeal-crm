import React from "react";
import { connect } from "react-redux";
import "../../assets/scss/components/app-loader.scss";
const TableLoader = props => {
  return props.tableLoader || props.loader ? (
    <div colSpan="5" style={{ height: "400px", width: "100%" }}>
      <div className="d-flex align-items-center justify-content-center w-100 ">
        <div className="fallback-spinner h-100">
          <div className="loading">
            <div className="effect-1 effects"></div>
            <div className="effect-2 effects"></div>
            <div className="effect-3 effects"></div>
          </div>
        </div>
      </div>
    </div>
  ) : null;
};

const mapStateToProps = state => {
  return {
    tableLoader: state.loader?.tableLoader
  };
};
export default connect(mapStateToProps, {})(TableLoader);
