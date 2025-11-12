import React from "react";
import { Modal, ModalBody, ModalFooter, Button } from "reactstrap";
import CalendarHeader from "../../views/business/calendar_component/day_header";
import CalendarDayBlock from "../../views/business/calendar_component/day_block";

let week = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thrusday",
  "Friday",
  "Saturday"
];
let calenderClm = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35"
];
const CalendarModal = ({
  isOpen,
  toggle,
  monthYear,
  amount,
  dailyFactor,
  getDailyFactor
}) => {
  const [currentDay, setcurrentDay] = React.useState(0);
  const [firstDay, setFirstDay] = React.useState(0);
  const [noOfDays, setNoOfDays] = React.useState(0);
  const [year, setYear] = React.useState(0);
  const [mnths, setMnths] = React.useState(0);
  const [perDayAmount, setPerDayAmount] = React.useState(0);
  const [daily_factors, setDailyFactors] = React.useState({});

  React.useEffect(() => {
    let dt = new Date();
    let firstDate = new Date(dt.getFullYear(), dt.getMonth(), 1);
    let dayName = dt.getDay();
    let monthNum = dt.getMonth();
    let year = dt.getFullYear();
    let noOfDays = new Date(year, monthNum + 1, 0).getDate();
    setNoOfDays(noOfDays);
    let firstDay = firstDate.getDay();
    setcurrentDay(dayName);
    setFirstDay(firstDay);
    setYear(year);
    monthNum = getPrependZero(monthNum + 1);
    setMnths(monthNum);
    let perDayAmount = Math.ceil(amount / noOfDays);
    setPerDayAmount(perDayAmount);
    setDailyFactors(dailyFactor);
  }, []);

  const getPrependZero = val => {
    return ("0" + val).slice(-2);
  };

  const valueChange = (val, id) => {
    // console.log(id);
    let date = id;
    let selectedWeekFactor = {
      ...daily_factors
    };
    selectedWeekFactor[date] = parseInt(val);
    setDailyFactors(selectedWeekFactor);
  };

  const removeFactor = () => {
    setDailyFactors({});
    getDailyFactor({});
    toggle();
  };
  const saveClick = () => {
    getDailyFactor(daily_factors);
    toggle();
  };
  const calendarHeader = week.map((itm, idx) => {
    return (
      <CalendarHeader
        value={itm}
        ch_cLs={idx === currentDay ? "holiday" : ""}
      />
    );
  });

  const calendarDay = calenderClm.map((itm, idx) => {
    return (
      <CalendarDayBlock
        id={`${year}-${mnths}-${getPrependZero(idx - firstDay + 1)}`}
        cl_cLs={idx < firstDay || idx >= noOfDays + firstDay ? "empty" : ""}
        cl_date={
          idx < firstDay || idx >= noOfDays + firstDay ? "" : idx - firstDay + 1
        }
        // cl_date="1"
        money={`$${perDayAmount}`}
        onChangeValue={(val, e) => valueChange(val, e)}
        value={
          daily_factors[
            `${year}-${mnths}-${getPrependZero(idx - firstDay + 1)}`
          ]
        }
      />
    );
  });
  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      size="lg"
      className="custom-popup calendar-popup"
      centered
    >
      <ModalBody className="pb-0">
        <div className="calendar-title-block">
          <h3 className="ib-tx-fifth f-bold mb-0"> {monthYear} </h3>
        </div>
        <div className="calender-main-wrapper">
          <div className="grid-container">
            {calendarHeader}
            {calendarDay}
          </div>
        </div>
      </ModalBody>
      <ModalFooter className="border-0">
        <Button
          color="transparent"
          className="btn-custom-grey"
          onClick={toggle}
        >
          {" "}
          Cancel{" "}
        </Button>
        <Button
          color="transparent"
          className="btn-custom-danger"
          onClick={() => removeFactor()}
        >
          {" "}
          Remove Daily Factors{" "}
        </Button>
        <Button color="primary" onClick={() => saveClick()}>
          Save
        </Button>{" "}
      </ModalFooter>
    </Modal>
  );
};

export default CalendarModal;
