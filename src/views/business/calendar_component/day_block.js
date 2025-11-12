import React from "react";
import { ComonIcons } from "../../../contents/commonIcons";
import { FormGroup, Input } from "reactstrap";
import {
  validateDigit,
  validateNum
} from "../../../validation/regexValidation";

const CalendarDate = ({
  cl_cLs,
  cl_date,
  cl_date_class,
  money_class,
  money,
  upper_block,
  onChangeValue,
  id,
  value
}) => {
  const arrowBlock = value => {
    return (
      <div className="functionality-block">
        <div className="increase link " onClick={() => increaseValue(value)}>
          {ComonIcons.Table_clm_increase}
        </div>
        <div className="decrease link" onClick={() => decreaseValue(value)}>
          {ComonIcons.Table_clm_decrease}
        </div>
      </div>
    );
  };
  const increaseValue = val => {
    let value = parseInt(val);
    valueChange(value + 1);
  };

  const decreaseValue = val => {
    let value = parseInt(val);
    if (value === 0) {
      return false;
    }
    valueChange(value - 1);
  };

  const valueChange = (val, e) => {
    if (!val) {
      return false;
    }
    let isNum = validateNum(val);
    if (!isNum) {
      return false;
    }
    onChangeValue(val, e);
  };
  return (
    <>
      <div className={`calendar-date grid-item ${cl_cLs}`}>
        <div className="grid-block">
          <div className="w-100">
            <div className={`d-flex justify-content-between upper_block`}>
              <p
                className={`h3 custom-date-ft f-600 mb-0 date ${cl_date_class}`}
              >
                {cl_date}
              </p>
              <p className={`h3 custom-date-ft f-700 mb-0 ${money_class}`}>
                {money}
              </p>
            </div>
          </div>
          <div className="w-100">
            <div className={`d-flex justify-content-between bottom_block`}>
              <FormGroup className="with-function-arrow mb-0 ">
                <Input
                  id={id}
                  type="text"
                  name="name"
                  placeholder="value"
                  onChange={e => valueChange(e.target.value, e.target.id)}
                  value={value}
                />
                {/* {arrowBlock(value)} */}
                <div className="functionality-block">
                  <div
                    className="increase link "
                    id={id}
                    onClick={e =>
                      valueChange(parseInt(value) + 1, e.currentTarget.id)
                    }
                  >
                    {ComonIcons.Table_clm_increase}
                  </div>
                  <div
                    className="decrease link"
                    id={id}
                    onClick={e =>
                      valueChange(parseInt(value) - 1, e.currentTarget.id)
                    }
                  >
                    {ComonIcons.Table_clm_decrease}
                  </div>
                </div>
              </FormGroup>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default CalendarDate;
