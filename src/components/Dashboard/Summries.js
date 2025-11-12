import React, { useMemo } from "react";
import CollapseRow from "./CollapseRow";

const Summries = ({ summaries, cevronClicked }) => {
  return (
    <>
      {useMemo(
        () => (
          <CollapseRow
            summaries={summaries}
            cevronClicked={(item, idx, index) =>
              cevronClicked(item, idx, index)
            }
          />
        ),
        [summaries, cevronClicked]
      )}
    </>
  );
};

export default Summries;
