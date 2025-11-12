import React from "react";
import Checkbox from "../../components/@vuexy/checkbox/CheckboxesVuexy";
import { ComonIcons } from "../../contents/commonIcons";
import { Check, ArrowDown } from "react-feather";
import { FormGroup, Input } from "reactstrap";
import { numEn, numPrice, signNum } from "../../validation/numberValidation";

const TableHead = ({
  trClass,
  colSpan,
  thTitle,
  thValues,
  percentValue,
  ...props
}) => {
  //main-title  custom-tab-th1 right-border ct-th
  return (
    <tr className={trClass}>
      <th className="chk-col" colSpan={colSpan}>
        {props.children}
      </th>
      {props.searchAvailable ? null : (
        <th className="blank-cl">{thTitle ? thTitle : null}</th>
      )}
      <th className="Imp-cl ir-cl ir-right">
        {thValues[0]
          ? typeof thValues[0] === "string"
            ? thValues[0]
            : // : thValues[0].toFixed(2)
              numEn(thValues[0])
          : 0}
        {thValues[0] === "Imp" ? "." : null}
      </th>
      {/* <th className="Imp-cl percent">
        {percentValue
          ? percentValue[0][0] !== undefined
            ? `${percentValue[0][0]}%`
            : null
          : null}
      </th> */}
     { props.percent ? <th className="Imp-cl percent">
          %
      </th>: <th className="Imp-cl percent">
        {percentValue
          ? percentValue[0][0] !== undefined
            ? `${percentValue[0][0]}%`
            : null
          : null}
      </th>
  }
      <th className="click-cl ir-cl ir-right">
        {thValues[1]
          ? typeof thValues[1] === "string"
            ? thValues[1]
            : // : thValues[1].toFixed(2)
              numEn(thValues[1])
          : 0}
      </th>



      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="click-cl percent">
        {percentValue
          ? percentValue[0][1] !== undefined
            ? `${percentValue[0][1]}%`
            : null
          : null}
      </th>
      }
      <th className="cpc-cl ir-cl ir-right">
        {thValues[2]
          ? typeof thValues[2] === "string"
            ? thValues[2]
            : // : thValues[2].toFixed(2)
              numPrice(thValues[2])
          : 0}
      </th>
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="cpc-cl percent">
        {percentValue
          ? percentValue[0][2] !== undefined
            ? `${percentValue[0][2]}%`
            : null
          : null}
      </th>}
      <th className="ctr-cl ir-cl ir-right">
        {thValues[3]
          ? typeof thValues[3] === "string"
            ? thValues[3]
            : thValues[3].toFixed(2) + "%"
          : 0}
      </th>
      
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>: <th className="ctr-cl percent">
        {percentValue
          ? percentValue[0][3] !== undefined
            ? `${percentValue[0][3]}%`
            : null
          : null}
      </th>
      }
      <th className="cost-cl ir-cl ir-right">
        {thValues[4]
          ? typeof thValues[4] === "string"
            ? thValues[4]
            : // : thValues[4].toFixed(2)
              signNum(thValues[4])
          : 0}
      </th>

      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="cost-cl percent">
        {percentValue
          ? percentValue[0][4] !== undefined
            ? `${percentValue[0][4]}%`
            : null
          : null}
      </th>
      }
      <th className="conv-cl ir-cl ir-right">
        {thValues[5]
          ? typeof thValues[5] === "string"
            ? thValues[5]
            : // : thValues[5].toFixed(2)
              numEn(thValues[5])
          : 0}
      </th>
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="conv-cl percent">
        {percentValue
          ? percentValue[0][5] !== undefined
            ? `${percentValue[0][5]}%`
            : null
          : null}
      </th>
    } 
      <th className="cpa-cl ir-cl ir-right">
        {thValues[6]
          ? typeof thValues[6] === "string"
            ? thValues[6]
            : // : thValues[6].toFixed(2)
              numPrice(thValues[6])
          : 0}
      </th>
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="cpa-cl percent">
        {percentValue
          ? percentValue[0][6] !== undefined
            ? `${percentValue[0][6]}%`
            : null
          : null}
      </th>}
      <th className="value-cl ir-cl ir-right ">
        {thValues[7]
          ? typeof thValues[7] === "string"
            ? thValues[7]
            : // : thValues[7].toFixed(2)
              signNum(thValues[7])
          : 0}
      </th>
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="value-cl percent">
        {percentValue
          ? percentValue[0][7] !== undefined
            ? `${percentValue[0][7]}%`
            : null
          : null}
      </th>}
      <th className="count-cl ir-cl ir-right">
        {thValues[8]
          ? typeof thValues[8] === "string"
            ? thValues[8]
            : // : thValues[8].toFixed(2)
              numEn(thValues[8])
          : 0}
      </th>
      { props.percent ? <th className="Imp-cl percent">
          %
      </th>:
      <th className="count-cl percent">
        {percentValue
          ? percentValue[0][8] !== undefined
            ? `${percentValue[0][8]}%`
            : null
          : null}
      </th>}
    </tr>
  );
};
export default TableHead;
