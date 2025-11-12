import React, { useEffect } from "react";
import Select from "react-select";
import ReactApexChart from "react-apexcharts";
import ReactTooltip from "react-tooltip";
import { connect } from "react-redux";
import { getMangerUsers, monthsOptions } from "../../constant/choices";

//actions
import {
  getSummariesApi,
  getSupporterScores
} from "../../redux/actions/apiAction/summariesApi";
import { getUsersApi } from "../../redux/actions/apiAction/userApi";

//img
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";

//constant
import { API_ROOT_IP } from "../../constant/config";
let token = JSON.parse(localStorage.getItem("LOCAL_STORAGE_TOKEN"));
let options = {
  chart: {
    height: 110,
    type: "radialBar"
  },
  colors: ["#7360ff"],
  plotOptions: {
    radialBar: {
      hollow: {
        size: "35%",
        imageWidth: 30,
        imageHeight: 30
      },
      dataLabels: {
        showOn: "always",
        name: {
          offsetY: -8,
          show: false,
          color: "#434343",
          fontSize: "10px"
        },
        value: {
          show: true,
          fontSize: "10px",
          offsetY: 3
        },
        formatter: function (val, opts) {
          return val;
        }
      }
    }
  },
  labels: ["data"]
};

//DashBoardHeader component to show header part of dashboard
const DashBoardHeader = props => {
  const [userOptions, setUserOptions] = React.useState([]);
  const [monthsOp, setMonthsOp] = React.useState([]);
  const [supportersScore, setSupportersScore] = React.useState([]);
  useEffect(() => {
    let setHeader = async () => {
      await props.getUsersApi(); //call user api
      let userOptions = getMangerUsers(props.users); //get users options
      setUserOptions(userOptions); //set user options in state
      let monthsOp = monthsOptions();
      setMonthsOp(monthsOp);
      await props.getSupporterScores(); //call supported api
      //set supporters
      let supportersScore = [];
      if (props.users && props.scores && props.scores.payload) {
        props.users.forEach(e1 =>
          props.scores.payload.forEach(e2 => {
            if (e1._id === e2.user_id) {
              supportersScore.push({
                score: e2.score,
                image: e1.image_small,
                name: e1.first_name + " " + e1.last_name,
                id: e1._id
              });
            }
          })
        );
      }
      setSupportersScore(supportersScore);
    };
    setHeader();
  }, []);

  //when user change
  const handleChangeUser = e => {
    props.getSummariesApi(
      token,
      null,
      null,
      "",
      "",
      new Date().getFullYear() + "-" + (new Date().getMonth() + 1),
      e.value
    );
  };

  const handleChangeMonth = selectedOption => {
    props.getSummariesApi(token, null, null, "", "", selectedOption.value, "");
  };
  return (
    <div className="search-filter-wrapper">
      <div className="filter-inner-wrapper d-inline-flex align-items-center justify-content-between w-100">
        <div className="user-manager">
          <div className="welcome-block">
            <h5 className="mb-0 lh-19">Hi</h5>
          </div>
          <div className="manager-select-wrapper">
            <div className="custom-arrow-hide manager-select">
              <Select
                className="React flex-fill"
                classNamePrefix="select"
                name="color"
                onChange={e => {
                  handleChangeUser(e);
                }}
                options={userOptions}
                isClearable={true}
                placeholder="Manager"
              />
            </div>
          </div>
        </div>
        <div className="manager-progress">
          <ul className="manager-progress-wrapper-block">
            {supportersScore && supportersScore.length > 0
              ? supportersScore.map((item, idx) => (
                  <li className="element" key={idx} data-tip={item.name}>
                    <div className="manager-image-block">
                      <img
                        // src={userImg}
                        src={
                          item ? `${API_ROOT_IP}/media/${item.image}` : userImg
                        }
                        className="manager-img img-fluid"
                        alt="manager"
                      />
                    </div>
                    <div className="apex-wrapper" style={{ width: "100px" }}>
                      <ReactApexChart
                        options={options}
                        series={item ? [item.score] : 0}
                        // series={this.state.series}
                        type="radialBar"
                      />
                    </div>
                    <ReactTooltip />
                  </li>
                ))
              : ""}
          </ul>
        </div>
        <div className="month-selector">
          <div className="custom-arrow-hide">
            <Select
              className="React flex-fill"
              classNamePrefix="select"
              name="color"
              // value={selectedOption}
              onChange={handleChangeMonth}
              options={monthsOp}
              placeholder="Month"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = state => {
  return { users: state.users?.users, scores: state.dashboard.scores };
};

export default connect(mapStateToProps, {
  getSummariesApi,
  getUsersApi,
  getSupporterScores
})(DashBoardHeader);
