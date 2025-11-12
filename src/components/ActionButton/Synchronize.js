import React, { Fragment, useState } from "react";
import { components } from "react-select";
import { syncApi } from "../../redux/actions/apiAction";

const Synchronize = props => {
  const sync = () => {
    var reqData = {};
    if (props.selectProps.name === "account") {
      reqData.source = props.selectProps.options[0].source;
      reqData.type = "source_accounts";
    }
    if (
      props.selectProps.name === "lead" ||
      props.selectProps.name === "purchase"
    ) {
      reqData.type = "conversion_types";
      if (props.selectProps.value && props.selectProps.value.length) {
        reqData.accountId = props.selectProps.value[0].accountId;
      }
    }
    syncApi(reqData);
  };
  return (
    <Fragment>
      <components.Menu {...props}>
        <>
          <div>{props.children}</div>
          <div className="change-data" onClick={() => sync()}>
            Synchronize
          </div>
        </>
      </components.Menu>
    </Fragment>
  );
};

export default Synchronize;
