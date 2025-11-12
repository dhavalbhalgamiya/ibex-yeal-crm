import React, { useState } from "react";
import {
  ButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from "reactstrap";
import { ComonIcons } from "../../../contents/commonIcons";
const DropdownControlled = ({ disabled, customCamp }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <ButtonDropdown
      isOpen={dropdownOpen}
      toggle={toggleDropdown}
      disabled={disabled}
    >
      <DropdownToggle color="primary" tag="a" className="plus-link">
        {ComonIcons.Plus}
      </DropdownToggle>
      <DropdownMenu>
        <DropdownItem onClick={() => {}}>
          Add Default Channel Group
        </DropdownItem>
        <DropdownItem onClick={customCamp}>Add Custom group</DropdownItem>
      </DropdownMenu>
    </ButtonDropdown>
  );
};
export default DropdownControlled;
