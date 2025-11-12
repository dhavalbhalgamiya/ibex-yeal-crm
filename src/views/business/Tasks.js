import React from 'react';
import {Helmet} from 'react-helmet'
import {
  Card,
  CardBody,
  FormGroup,
  Input,
  Dropdown,
  DropdownMenu,
  DropdownToggle,DropdownItem, Label, Table
} from "reactstrap";
import Select from 'react-select';
import { ComonIcons } from "../../contents/commonIcons";
import { ChevronDown, MinusCircle } from 'react-feather';
import { Link } from 'react-router-dom';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import TableRow from '../business/taskComponent/tableRow'
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";
import {
  updateSettingApi,
  accountApi,
  selectedAccounts
} from "../../redux/actions/apiAction";
import CustomPagination from '../../components/Pagination/staticPagination'
//constant
import { API_ROOT_IP } from "../../constant/config";
import FirstHeader from './taskComponent/firstHeader';
import SecondHeader from './taskComponent/secondHeader';
// import FirstHeader from './taskComponent/first_block';
// import SecondHeader from './taskComponent/fisrt_block_1';
const options = [
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'vanilla', label: 'Vanilla' },
];
const Groupbyoptions = [
  { value: 'duedate', label: 'Due Date' },
  { value: 'assignee', label: 'Assignee' },
];
const Selectbyoptions = [
  { value: 'Compact', label: 'Compact' },
  { value: 'Expand', label: 'Expand' },
  { value: 'Seperate', label: 'Seperate' },
];
const sportoptions = [
  { value: 'assignme', label: (
    <div className>
       <FormGroup check>
        <Label check>
          <Input type="checkbox" checked />{' '}
          Check me out
          </Label>
        </FormGroup>
    </div>
  ) },
 
];
class Tasks extends React.Component {
  state = {
    selectedOption: null,
    ct_dropdownOpen:false,
    dropdownOpen:false,
    groupoptions:false,
    selectedbyoptions:false,
    sportbyoptions:false,
  };
 toggle = () => {
  this.setState({dropdownOpen : !this.state.dropdownOpen});
 }
 ct_toggle = () => {
  this.setState({ct_dropdownOpen : !this.state.ct_dropdownOpen});
 }
  handleChange = selectedOption => {
    this.setState({ selectedOption });
    console.log(`Option selected:`, selectedOption);
  };
  grouphandleChange = groupoptions => {
    this.setState({ groupoptions });
    console.log(`Option selected:`, groupoptions );
  };
  selectedbyhandleChange = selectedbyoptions => {
    this.setState({ selectedbyoptions });
  };
  sportsbyhandleChange = sportbyoptions => {
    this.setState({ sportbyoptions });
  };
  render() {
    const { selectedOption } = this.state;
    const { groupoptions } = this.state;
    const {selectedbyoptions }= this.state;
    const {sportbyoptions }= this.state;
    
  const bsname = JSON.parse(localStorage.getItem('oneBusiness')).name
  let userOptions = JSON.parse(localStorage.getItem("activeUsers")).map(i => {
    return {
      value: i._id,
      label: (
        <div className="input-with-image">
          <div className="img-wrapper" style={{}}>
            <img
              // ${API_ROOT_IP}/media/${user.image_small}
              src={`${API_ROOT_IP}/media/${i.image_small}`}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span>{i.first_name ? `${i.first_name} ${i.last_name}` : i.email}</span>
        </div>
      )
    };
  });
    return (
      <div>
        <Helmet htmlAttributes>
          <html lang="en" />
            <title>Tasks - {bsname} - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <div className="Task-section select-arrow-blue inner-task">
          <Card className="mb-1">
            <CardBody className>
              {/* <div className="main-task-data">
                <div className="first-main-task-data">
                  <FirstHeader />
                </div>
                <div className="second-main-task-data">
                  <SecondHeader />
                </div>
              </div> */}
                  <FirstHeader />
                  <SecondHeader />

            <div className>
              <div className="app-table task-table horizontal-responsive-table select-image-remove">
                <Table bordered responsive className="mb-0" >
                  <thead>
                    <tr className="" style={{ background: "#f2f2f2" }}>
                      <th className="center-align sign-clm">
                      <svg width="22" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7734 20C5.1223 20 0.523926 15.5143 0.523926 10C0.523926 4.48566 5.1223 0 10.7734 0C16.4253 0 21.0229 4.48566 21.0229 10C21.0229 15.5143 16.4245 20 10.7734 20ZM10.7734 1.54918C5.99719 1.54918 2.11175 5.34004 2.11175 10C2.11175 14.66 5.99719 18.4508 10.7734 18.4508C15.5496 18.4508 19.4351 14.66 19.4351 10C19.4351 5.34004 15.5496 1.54918 10.7734 1.54918Z" fill="black"/>
                        <path d="M14.7429 10.8447H6.8037C6.36545 10.8447 6.00977 10.4977 6.00977 10.0701C6.00977 9.64254 6.36545 9.29551 6.8037 9.29551H14.7429C15.1811 9.29551 15.5368 9.64254 15.5368 10.0701C15.5368 10.4977 15.1811 10.8447 14.7429 10.8447Z" fill="black"/>
                        </svg>
                      </th>
                      <th className="center-align " colSpan="6">
                        <span className="f-bold">Overdue</span>{' '}
                        <span className="font-weight-normal">(16 Tasks)</span>
                      </th>
                      </tr>
                  </thead>
                  <tbody>
                      <TableRow />
                      <TableRow />
                      <TableRow />
                      <TableRow />
                  </tbody>
                </Table>
              </div>
              <CustomPagination />
            </div>
            </CardBody>
          </Card>
        </div>    
      </div>
    );
  }
}

export default Tasks;
