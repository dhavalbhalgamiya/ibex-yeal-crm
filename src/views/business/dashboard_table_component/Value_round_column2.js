import { ComonIcons } from "../../../contents/commonIcons";
import React, { useState, forwardRef } from "react";
import {
  ButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
const Value_round_column2 = ({
  customClass,
  valueClass,
  value,
  mainClass,
  confirmClick,
  budget,
  modelType,
  name
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [warning, setWarning] = useState("");
  React.useEffect(() => {
    setWarningClass(budget);
  }, []);
  const setWarningClass = bugt => {
    let warning = "";
    if (name === "goal") {
      warning = getCustomClass(bugt.goalConfirmedAt);
    }
    if (name === "budget") {
      warning = getCustomClass(bugt.budgetConfirmedAt);
    }
    setWarning(warning);
  };
  const getCustomClass = date => {
    if (modelType === "business") {
      let dt = new Date();
      let firstDate = new Date(dt.getFullYear(), dt.getMonth(), 1);
      let confirmedDate = new Date(date);
      if (confirmedDate < firstDate) {
        return "";
      } else {
        return "d-none f-bold";
      }
    } 
    
  };
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };
  const onClickCalled = async () => {
    let onConfirm = await confirmClick();
    if (onConfirm) {
      setWarningClass(onConfirm);
    }
    toggleDropdown();
  };
  return (
    <div className={`mothely-budget-wrapper ${mainClass}`}>
    {modelType==='business' || modelType==='Business' ? <>
     <div className={`blk-1 ${warning} ${customClass}`}>
        <ButtonDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="transparent" tag="div" className="icon">
            {ComonIcons.excl_lt}
          </DropdownToggle>
          <DropdownMenu className="exclamation-drp">
            <div className="d-flex align-items-center">
              <div className="text-content">Confirm</div>
              <ul className="d-inline-flex">
                <li className="d-inline-flex" onClick={() => onClickCalled()}>
                  {ComonIcons.True}
                </li>
                <li
                  className="d-inline-flex"
                  onClick={() => setDropdownOpen(false)}
                >
                  {ComonIcons.closeDek}
                </li>
              </ul>
            </div>
          </DropdownMenu>
        </ButtonDropdown>
      </div>
      <div
        className={`blk-2 ${valueClass}`}
        style={{ fontWeight: warning ? "900" : "400" }}
      >
        {" "}
        {value}
      </div> </> : <>
          <div className={`blk-1  ${customClass}`}>
        <ButtonDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="transparent" tag="div" className="icon">
            {/* {ComonIcons.excl_lt} */}
          </DropdownToggle>
          <DropdownMenu className="exclamation-drp">
            <div className="d-flex align-items-center">
              <div className="text-content">Confirm</div>
              <ul className="d-inline-flex">
                <li className="d-inline-flex" onClick={() => onClickCalled()}>
                  {ComonIcons.True}
                </li>
                <li
                  className="d-inline-flex"
                  onClick={() => setDropdownOpen(false)}
                >
                  {ComonIcons.closeDek}
                </li>
              </ul>
            </div>
          </DropdownMenu>
        </ButtonDropdown>
      </div>
      <div
        className={`blk-2 ${valueClass}`}
        style={{ fontWeight: "900"  }}
      >
        {" "}
        {value}
      </div>
      </>}
      
    </div>
  );
};
export default Value_round_column2;