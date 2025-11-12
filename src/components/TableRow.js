import React, { useEffect, Fragment } from "react";
import { Input, Button } from "reactstrap";
import Checkbox from "./@vuexy/checkbox/CheckboxesVuexy";
import { Check } from "react-feather";
import Select, { components } from "react-select";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import Synchronize from "./ActionButton/Synchronize";

const TableRow = props => {
  const {
    icon,
    name,
    disable,
    options,
    accountChange,
    accountValue,
    websiteChange,
    dateChange
  } = props;
  const [isChecked, setIsChecked] = React.useState(false);
  useEffect(() => {
    if (Object.keys(accountValue).length) {
      setIsChecked(true);
    }
  }, [accountValue]);

  return (
    <tr>
      <td className="chk-col">
        <Checkbox
          color="primary"
          icon={<Check className="vx-icon" size={16} />}
          defaultChecked={false}
          checked={isChecked}
          onChange={() => setIsChecked(!isChecked)}
        />
      </td>
      <td className="channel-col">
        <img src={icon} alt="logo" className={isChecked ? " " : "grey-scale"} />{" "}
        {name}
      </td>
      <td className="accsync-col">
        <Select
          className="React flex-fill"
          classNamePrefix="select"
          //   defaultValue={SelectOptions[0]}
          name="account"
          options={options}
          placeholder=""
          isDisabled={!isChecked}
          onChange={e => accountChange(e)}
          value={Object.keys(accountValue).length ? accountValue : null}
          components={{ Menu: Synchronize }}
        />
      </td>
      <td className="url-col">
        <Input
          type="text"
          name="name"
          id="website"
          placeholder="www.dummy.com"
          disabled={!isChecked ? true : disable.includes("url") ? true : false}
          value={
            Object.keys(accountValue).length
              ? accountValue.type === "adwords" &&
                accountValue.configuration.googleAdsUrl
                ? accountValue.configuration.googleAdsUrl
                : ""
              : ""
          }
          onChange={e => websiteChange(e.target.value)}
        />
      </td>
      <td className="leadconv-col">
        <Select
          isMulti
          name="lead"
          //   options={SelectOptions}
          placeholder="Option 1,Option 3"
          className="React"
          classNamePrefix="select"
          isDisabled={
            !isChecked ? true : disable.includes("lead") ? true : false
          }
          value={
            Object.keys(accountValue).length &&
            (accountValue.type === "bing" || accountValue.type === "facebook")
              ? accountValue.configuration.leadConversions.map(i => {
                  return { value: i, label: i, accountId: accountValue.id };
                })
              : null
          }
          components={{ Menu: Synchronize }}
        />
      </td>
      <td className="purcnv-col">
        <Select
          isMulti
          name="purchase"
          //   options={SelectOptions}
          placeholder="Option 2"
          className="React"
          classNamePrefix="select"
          value={
            Object.keys(accountValue).length &&
            (accountValue.type === "bing" || accountValue.type === "facebook")
              ? accountValue.configuration.purchaseConversions.map(i => {
                  return { value: i, label: i, accountId: accountValue.id };
                })
              : null
          }
          isDisabled={
            !isChecked ? true : disable.includes("purchase") ? true : false
          }
          components={{
            Menu: Synchronize
          }}
        />
      </td>
      <td className="limitsqr-col">
        <div className="position-relative">
          <Flatpickr
            className="form-control"
            placeholder="All time"
            value={
              Object.keys(accountValue).length
                ? accountValue.configuration.startDate
                : null
            }
            options={{
              altInput: true,
              altFormat: "F j",
              dateFormat: "m-d",
              minDate: new Date()
            }}
            onChange={date => {
              dateChange(date[0]);
            }}
            disabled={disable.includes("date") ? true : false}
          />
        </div>
      </td>
    </tr>
  );
};

export default TableRow;
