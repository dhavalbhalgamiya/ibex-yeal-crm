import React from "react";
import { ArrowDown, ArrowUp } from "react-feather";

const SecondaryHead = ({
  headName,
  orderKey,
  order,
  onMouseEnter,
  ascendOrder,
  descendOrder,
  className,
  orderKeyValue
}) => {
  return (
    <>
      <th className={className} onMouseEnter={onMouseEnter}>
        {" "}
        <span className="sorting-arrow fade-in-custom">
          {orderKey === orderKeyValue ? (
            order === "descend" ? (
              <ArrowDown onClick={ascendOrder} />
            ) : (
              <ArrowUp onClick={descendOrder} />
            )
          ) : null}
        </span>
        {headName}{"."}
      </th>
      <th className="Imp-cl percent"></th>
    </>
  );
};

export default SecondaryHead;
