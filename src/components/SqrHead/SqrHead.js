import React from "react";
import { FormGroup, Input } from "reactstrap";
//component
import TableHead from "../TableHead/TableHead";
import Checkbox from "../@vuexy/checkbox/CheckboxesVuexy";

//constant
import { TH_VALUES } from "../../constant/choices";
import { ComonIcons } from "../../contents/commonIcons";

//icons
import { Check } from "react-feather";
const SqrHead = ({
  accountValues,
  dataSetValue,
  dataSetPercentValue,
  exportCsv,
  allKeyWords,
  onChangeAllKeywords,
  totalValue,
  resetCondition,
  resetClicked,
  onChangeSearch,
  searchValue
}) => {
  return (
    <>
      <TableHead
        percent={true}
        trClass="main-title  custom-tab-th1 right-border ct-th"
        thValues={TH_VALUES}
        colSpan="4"
      />
      <TableHead
        trClass="right-border ct-th"
        thValues={accountValues}
        thTitle="Accounts"
        colSpan="4"
      />
      <TableHead
        trClass="right-border ct-th"
        thValues={dataSetValue}
        percentValue={dataSetPercentValue}
        thTitle="DataSet"
        colSpan="4"
      >
        <div className="d-flex align-items-center">
          <div className="d-inline-flex">
            <button
              className="btn btn-tb-export green"
              type="btn"
              onClick={exportCsv}
            >
              {ComonIcons.xlcs} <span className="is-make-svg">Export</span>
            </button>
          </div>
          <div
            className={
              allKeyWords
                ? "d-inline-flex show-data newest f-bold"
                : "d-inline-flex show-data newest"
            }
          >
            <Checkbox
              color="primary"
              icon={<Check className="vx-icon" size={16} />}
              label="Show all Keywords"
              checked={allKeyWords}
              className="mr-2"
              onChange={onChangeAllKeywords}
            />
          </div>
        </div>
      </TableHead>
      <TableHead
        trClass="right-border ct-th total-bold"
        thValues={totalValue}
        percentValue={dataSetPercentValue}
        searchAvailable
        colSpan="5"
      >
        <div className="d-flex align-items-center ">
          <div className="d-inline-flex">
            <button
              className="btn btn-tb-export blue-bg"
              type="btn"
              onClick={resetClicked}
              disabled={!resetCondition}
            >
              {ComonIcons.Reset} <span className="is-make-svg">Reset</span>
            </button>
          </div>
          <div className="d-inline-flex search-table-data">
            <FormGroup className="mb-0">
              <Input
                type="text"
                name="name"
                id="businessname"
                placeholder="Search here"
                onChange={onChangeSearch}
                value={searchValue}
              ></Input>
              <div className="search-icon">{ComonIcons.Search}</div>
            </FormGroup>
          </div>
        </div>
      </TableHead>
    </>
  );
};

export default SqrHead;
