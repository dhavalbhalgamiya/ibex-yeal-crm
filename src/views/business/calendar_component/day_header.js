import React from "react";


const CalendarHeader = ({
    ch_cLs,
    value
}) => {
    return (
        <>
          <div className={`calendar-header grid-item ${ch_cLs}`}>
                <div className="grid-block">
                    <div >
                        {value}
                    </div>
                </div>
              </div>
        </>
    )
}
export default CalendarHeader