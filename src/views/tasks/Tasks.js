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
import TableRow from './taskComponent/tableRow'
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";
import CustomPagination from '../../components/Pagination/staticPagination'
//constant
import { API_ROOT_IP } from "../../constant/config";
import FirstHeader from './taskComponent/firstHeader';
import SecondHeader from './taskComponent/secondHeader';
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
class GlobalTasks extends React.Component {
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
    
 // const bsname = JSON.parse(localStorage.getItem('oneBusiness')).name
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
            <title>Tasks - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <div className="Task-section select-arrow-blue global-task">
          <Card className="mb-1">
            <CardBody className>
             <FirstHeader />
              <SecondHeader />
            <div className>
              <div className="app-table task-table horizontal-responsive-table select-image-remove">
                <Table bordered responsive className="mb-0" >
                  <thead>
                    <tr className="" style={{ background: "#f2f2f2" }}>
                      <th className="center-align sign-clm">
                      <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                      <TableRow />
                      <TableRow />
                      <tr>
                        <td className="center-align sign-clm border-hide-clm">
                            <div className="checkmark">
                              {ComonIcons.checkmark_ts}
                            </div>
                          </td>
                          <td className="center-align user-copy-clm border-hide-clm" >
                            <div className="main">
                              <div className="block-1">
                                <img src={userImg} className="img-fluid img-wrapper" />
                              </div>
                                <div className="block-2">David - AK Copy </div>
                            </div>
                          </td> 
                          <td className="center-align content">
                        {/* use 'f-bold' class for bold text */}
                          
                            <span className="f-bold">
                            {/* use below 'span for image before content */}
                                
                                <span className="content-svg-span">
                                <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M19.4057 13.8136L11.7391 1.11108C11.3283 0.412346 10.598 0 9.78784 0C8.97765 0 8.24745 0.412346 7.82526 1.12246L0.579527 13.8136C0.157336 14.5238 0.145926 15.3828 0.556667 16.1159C0.967485 16.8375 1.70913 17.2727 2.54218 17.2727H17.4431C18.2761 17.2727 19.0177 16.8375 19.4286 16.1159C19.8393 15.3828 19.8279 14.5238 19.4057 13.8136Z" fill="#FF0006"/>
                                  <path d="M10.9298 4.58203V9.26951C10.9298 9.91403 10.4163 10.4414 9.78876 10.4414C9.16118 10.4414 8.64771 9.91403 8.64771 9.26951V4.58203C8.64771 3.9375 9.16118 3.41016 9.78876 3.41016C10.4163 3.41016 10.9298 3.93754 10.9298 4.58203Z" fill="white"/>
                                  <path d="M10.9293 13.957C10.9293 14.6016 10.4158 15.1289 9.78827 15.1289C9.16069 15.1289 8.64722 14.6016 8.64722 13.957C8.64722 13.3125 9.16069 12.7852 9.78827 12.7852C10.4158 12.7852 10.9293 13.3125 10.9293 13.957Z" fill="white"/>
                                  </svg>

                                </span>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                          </span>
                          </td>  
                          <td className="month-clm">
                            <div className="main revert justify-content-center">
                              <div className="block-2">6 Months </div>
                              <div className="block-1">
                                <img src={userImg} className="img-fluid img-wrapper" />
                              </div>
                            </div>
                          </td>
                          <td className="user-drp-clm">
                            <div className="main justify-content-center  w-100">
                                <Select
                                    className="React flex-fill custom-place-holder"
                                    classNamePrefix="select"
                                    name="lead"
                                    menuPortalTarget={document.body}
                                    styles={{ menu: base => ({ ...base, position: 'relative',minWidth:'170px',right:'0',left:'auto' }) }}
                                    placeholder={( <div className="main">
                                    <div className="block-1 mr-0">
                                      <img src={userImg} className="img-fluid img-wrapper" />
                                    </div>
                                    </div>)}
                                    options={userOptions}
                                  />
                            </div>
                          </td>
                          <td className="calendar-date-clm ">
                            {/* use 'red' class for red text in this column   */}
                              <div className="position-relative">
                              <Flatpickr
                                className="form-control"
                                placeholder="March 18"
                                options={{
                                  altInput: true,
                                  altFormat: "F j",
                                  dateFormat: "m-d",
                                }}
                                onChange={(date) => {                            
                                }}
                              />
                            </div>
                          </td>
                          <td className="empty-clm">
                          </td>
                        </tr>
                        <tr>
                        <td className="center-align sign-clm border-hide-clm">
                            <div className="checkmark">
                              {ComonIcons.checkmark_ts}
                            </div>
                          </td>
                          <td className="center-align user-copy-clm border-hide-clm" >
                            <div className="main">
                              <div className="block-1">
                                <img src={userImg} className="img-fluid img-wrapper" />
                              </div>
                                <div className="block-2">David - AK Copy </div>
                            </div>
                          </td> 
                          <td className="center-align content">
                        {/* use 'f-bold' class for bold text */}
                          
                            <span className="f-bold">
                            {/* use below 'span for image before content */}
          
                                <span className="content-svg-span">
                                    {ComonIcons.chat_refresh}
                                </span>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                          </span>
                          </td>  
                          <td className="month-clm">
                            <div className="main revert justify-content-center">
                              <div className="block-2">6 Months </div>
                              <div className="block-1">
                                <img src={userImg} className="img-fluid img-wrapper" />
                              </div>
                            </div>
                          </td>
                          <td className="user-drp-clm">
                            <div className="main justify-content-center  w-100">
                                <Select
                                    className="React flex-fill custom-place-holder"
                                    classNamePrefix="select"
                                    name="lead"
                                    menuPortalTarget={document.body}
                                    styles={{ menu: base => ({ ...base, position: 'relative',minWidth:'170px',right:'0',left:'auto' }) }}
                                    placeholder={( <div className="main">
                                    <div className="block-1 mr-0">
                                      <img src={userImg} className="img-fluid img-wrapper" />
                                    </div>
                                    </div>)}
                                    options={userOptions}
                                  />
                            </div>
                          </td>
                          <td className="calendar-date-clm ">
                            {/* use 'red' class for red text in this column   */}
                              <div className="position-relative">
                              <Flatpickr
                                className="form-control"
                                placeholder="March 18"
                                options={{
                                  altInput: true,
                                  altFormat: "F j",
                                  dateFormat: "m-d",
                                }}
                                onChange={(date) => {                            
                                }}
                              />
                            </div>
                          </td>
                          <td className="empty-clm">
                          </td>
                        </tr>
                 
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
export default GlobalTasks;
