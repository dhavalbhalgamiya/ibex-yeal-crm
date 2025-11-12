import React from "react";
import ReactTooltip from "react-tooltip";
import {
  Card,
  CardBody,
  Button,
  UncontrolledButtonDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  CustomInput
} from "reactstrap";
import { ComonIcons } from "../../contents/commonIcons";
import { ChevronDown } from "react-feather";
import Select from "react-select";
import { timers } from "jquery";
const Navbar = ({
  campaigns,
  nav,
  period,
  syncTime,
  changePeriod,
  toggleSwitch,
  negativeKeyword,
  refresh,
  loading,
  ...props
}) => {
  const SelectOptions = campaigns;
  const periodOptions = [
    { value: "ALL_TIME", label: "All time" },
    { value: "LAST_60_DAYS", label: "Last 60 days" },
    { value: "LAST_30_DAYS", label: "Last 30 days" },
    { value: "LAST_14_DAYS", label: "Last 14 days" },
    { value: "LAST_7_DAYS", label: "Last 7 days" },
    { value: "YESTERDAY", label: "Yesterday" }
  ];
  return (
    <Card
      className={nav ? "filter-main-wrapper fixed-top" : "filter-main-wrapper"}
    >
      <CardBody>
        <div className="d-flex filters">
          <div className="period-title mb-0 h4 ib-tx-fifth">Period</div>
          <div className="period-select" style={{ minWidth: "150px" }}>
            <Select
              className="React flex-fill border-bb-inner best-bb"
              classNamePrefix="select"
              defaultValue={periodOptions[period.key]}
              name="color"
              options={periodOptions}
              onChange={e => {
                changePeriod(e);
              }}
            />
          </div>
          <div className="toggle-main-wrapper">
            <div className="toggle-wrapper-input bb-border bg-white">
              <CustomInput
                type="switch"
                id="exampleCustomSwitch"
                name="customSwitch"
                className="new-switch"
                inline
                defaultChecked
                defaultValue="edge"
                onChange={e => toggleSwitch(e)}
              >
                <span className="switch-label"> {ComonIcons.Edge}</span>
              </CustomInput>
            </div>
            <div className="toggle-wrapper-input bb-border bg-white">
              <CustomInput
                type="switch"
                id="exampleCustomSwitchdisabled"
                name="customSwitchdisabled"
                inline
                className="checks new-switch"
                defaultChecked
                defaultValue="microsoft"
                onChange={e => toggleSwitch(e)}
              >
                <span className="switch-label">{ComonIcons.Microsoft}</span>
              </CustomInput>
            </div>
          </div>
          <div className="select-categories custom-arrow-hide border-c7-inner">
            <Select
              isMulti
              name="colors"
              options={SelectOptions}
              className="React"
              classNamePrefix="select"
              placeholder="All Campaigns"
            />
          </div>

          <div className="btn-with-drop">
            <div className="table-input-with-drp">
              <div className="select-btn border-c7">
                <div className="dropdown d-inline-block w-100">
                  <UncontrolledButtonDropdown>
                    <Button
                      color="transparent"
                      className="with-right-border btn-blk-primary text-left box-button-1"
                      onClick={() => {
                        negativeKeyword("notInclude");
                      }}
                    >
                      <span className="filt-svg">{ComonIcons.MinusWithRound}</span>
                      <span>Negative KW</span>
                    </Button>
                    <DropdownToggle
                      className="dropdown-toggle-split btn-blk-primary btn-arr btn-arrow-white width-set-1"
                      color="transparent"
                      caret
                    >
                     <svg width="15" height="8" viewBox="0 0 15 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.564 0.180176C14.5069 0.12306 14.4392 0.0777452 14.3647 0.0468292C14.2901 0.0159133 14.2102 0 14.1295 0C14.0488 0 13.9688 0.0159133 13.8943 0.0468292C13.8197 0.0777452 13.752 0.12306 13.695 0.180176L7.37198 6.50317L1.04898 0.180176C0.933739 0.0649392 0.777445 0.000198364 0.614476 0.000198364C0.451507 0.000198364 0.295212 0.0649392 0.179976 0.180176C0.0647392 0.295412 0 0.451708 0 0.614677C0 0.777647 0.0647392 0.933942 0.179976 1.04918L6.93698 7.80618C6.994 7.86329 7.06173 7.90861 7.13629 7.93952C7.21084 7.97044 7.29076 7.98635 7.37148 7.98635C7.45219 7.98635 7.53211 7.97044 7.60666 7.93952C7.68122 7.90861 7.74895 7.86329 7.80598 7.80618L14.563 1.04918C14.6202 0.992217 14.6655 0.924542 14.6965 0.850021C14.7276 0.775501 14.7436 0.695595 14.7436 0.614883C14.7437 0.534172 14.7279 0.454238 14.6971 0.379646C14.6663 0.305055 14.621 0.237269 14.564 0.180176Z" fill="#7360FF"/>
                      </svg>

                    </DropdownToggle>
                    <DropdownMenu>
                      <DropdownItem
                        tag="a"
                        onClick={() => {
                          negativeKeyword("include");
                        }}
                      >
                        Include disabled campaigns
                      </DropdownItem>
                    </DropdownMenu>
                  </UncontrolledButtonDropdown>
                </div>
              </div>
              <div className="select-btn border-c7">
                <div className="dropdown w-100 d-inline-block">
                  <UncontrolledButtonDropdown>
                    <Button
                      color="transparent"
                      className={
                        !loading
                          ? "with-right-border btn-blk-primary text-left box-button-1"
                          : "with-right-border rotate btn-blk-primary text-left box-button-1"
                      }
                      onClick={() => {
                        refresh("keyword");
                      }}
                      disabled={loading ? true : false}
                      data-tip={!loading ? "Synced at " + syncTime : null}
                      data-event-off="click"
                    >
                      <span className="filt-svg">{ComonIcons.Reset}</span>
                      <span>KW Presence</span>
                    </Button>
                    <ReactTooltip />
                    <DropdownToggle
                      className="dropdown-toggle-split btn-blk-primary btn-arr btn-arrow-white width-set-2"
                      color="transparent"
                      caret
                    >
                      <svg width="15" height="8" viewBox="0 0 15 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.564 0.180176C14.5069 0.12306 14.4392 0.0777452 14.3647 0.0468292C14.2901 0.0159133 14.2102 0 14.1295 0C14.0488 0 13.9688 0.0159133 13.8943 0.0468292C13.8197 0.0777452 13.752 0.12306 13.695 0.180176L7.37198 6.50317L1.04898 0.180176C0.933739 0.0649392 0.777445 0.000198364 0.614476 0.000198364C0.451507 0.000198364 0.295212 0.0649392 0.179976 0.180176C0.0647392 0.295412 0 0.451708 0 0.614677C0 0.777647 0.0647392 0.933942 0.179976 1.04918L6.93698 7.80618C6.994 7.86329 7.06173 7.90861 7.13629 7.93952C7.21084 7.97044 7.29076 7.98635 7.37148 7.98635C7.45219 7.98635 7.53211 7.97044 7.60666 7.93952C7.68122 7.90861 7.74895 7.86329 7.80598 7.80618L14.563 1.04918C14.6202 0.992217 14.6655 0.924542 14.6965 0.850021C14.7276 0.775501 14.7436 0.695595 14.7436 0.614883C14.7437 0.534172 14.7279 0.454238 14.6971 0.379646C14.6663 0.305055 14.621 0.237269 14.564 0.180176Z" fill="#7360FF"/>
                      </svg>

                    </DropdownToggle>
                    <DropdownMenu>
                      <DropdownItem
                        tag="a"
                        onClick={() => {
                          refresh("noKeyword");
                        }}
                        disabled={loading ? true : false}
                        data-tip={!loading ? "Synced at " + syncTime : null}
                        data-event-off="click"
                      >
                        <span className="mr-1">{ComonIcons.Reset}</span>
                        Full SQR Refresh
                      </DropdownItem>
                      <ReactTooltip />
                    </DropdownMenu>
                  </UncontrolledButtonDropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
export default Navbar;
