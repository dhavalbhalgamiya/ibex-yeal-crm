import React from 'react';
import {Helmet} from 'react-helmet'
import {
  Card,
  CardBody,
  FormGroup,
  Input,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
  DropdownItem, 
  Label, 
  Table, 
  Col, 
  Row , 
  CustomInput,
  Form, 
  CardHeader, ButtonDropdown
} from "reactstrap";
import DropzoneBasic from "../../extensions/dropzone/custom_dropzone";

import Checkbox from "../../components/@vuexy/checkbox/CheckboxesVuexy";
import Select ,{components} from 'react-select';
import { ComonIcons } from "../../contents/commonIcons";
import { Check, CheckSquare, ChevronDown, MinusCircle, X } from 'react-feather';
import { Link } from 'react-router-dom';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import userImg from "../../assets/img/portrait/small/avatar-s-9.jpg";
import ReactTooltip from "react-tooltip";
import "../../../src/assets/scss/plugins/extensions/dropzone.scss"
import CustomdatePicker from '../business/customDatepicker'
//constant
import { API_ROOT_IP } from "../../constant/config";
const Priorityoptions = [
  {value:'low', label:(
        <div className="low-priority options-blk">
          <span className="blk-1">{ComonIcons.yellowExclanation} </span> <span className="blk-2">Low</span>
          </div>
      )
  },
  {value:'high', label:(
    <div className="high-priority options-blk">
       <span className="blk-1">{ComonIcons.redExclanation} </span> <span className="blk-2">High</span>
      </div>
  )
}
];
const Groupbyoptions = [
  { value: 'duedate', label: 'Due Date' },
  { value: 'assignee', label: '132313' },
];
const Selectbyoptions = [
  { value: 'Compact', label: 'Compact' },
  { value: 'Expand', label: 'Expand' },
  { value: 'Seperate', label: 'Seperate' },
];

const DropdownIndicator = props => {
  return (
    <components.DropdownIndicator {...props}>
        <svg  width="16" height="7" viewBox="0 0 16 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.9035 0.158247C14.849 0.10809 14.7842 0.0682969 14.7129 0.0411386C14.6415 0.0139803 14.565 0 14.4878 0C14.4105 0 14.3341 0.0139803 14.2627 0.0411386C14.1914 0.0682969 14.1266 0.10809 14.0721 0.158247L8.02582 5.69715L1.97954 0.158247C1.8685 0.0608388 1.72023 0.00714809 1.5665 0.00867355C1.41276 0.010199 1.2658 0.0668247 1.15708 0.166414C1.04837 0.266003 0.986563 0.400636 0.984898 0.541468C0.983233 0.682301 1.04184 0.818128 1.14818 0.919851L7.61316 6.84232C7.72343 6.94329 7.87295 7 8.02885 7C8.18475 7 8.33427 6.94329 8.44453 6.84232L14.9035 0.919851C14.9582 0.869928 15.0017 0.810588 15.0313 0.745239C15.061 0.67989 15.0762 0.609817 15.0762 0.539049C15.0762 0.468281 15.061 0.398209 15.0313 0.332859C15.0017 0.26751 14.9582 0.20817 14.9035 0.158247Z" fill="#7360FF"/>
        </svg>
    </components.DropdownIndicator>
  );
};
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
class AddTasks extends React.Component {
  state = {
    selectedOption: null,
    ct_dropdownOpen:false,
    dropdownOpen:false,
    watcher_dropdownOpen_st:false,
    groupoptions:false,
    selectedbyoptions:false,
    sportbyoptions:false,
    chat_refresh:false,
    chat_menu:false,
    ct_date_picker:false,
    Priorityoptions_to:false,
    checkmark_stats:false
  };
 toggle = () => {
  this.setState({dropdownOpen : !this.state.dropdownOpen});
 }
 chattoggle = () => {
  this.setState({chat_refresh : !this.state.chat_refresh});
 }
 chatmenutoggle = () => {
  this.setState({chat_menu : !this.state.chat_menu});
 }
 CheckedToggle= () => {
  this.setState({checkmark_stats : !this.state.checkmark_stats});
  console.log(this.state.checkmark_stats)
 }

 
 ct_date_pickertoggle = () => {
  this.setState({ct_date_picker : !this.state.ct_date_picker});
 }
 watcher_dropdownOpen = () =>{
    this.setState({watcher_dropdownOpen_st : !this.state.watcher_dropdownOpen_st});     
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
  Priority_toggle = Priorityoptions_to  => {
    this.setState({ Priorityoptions_to });
  };
  render() {
    const { selectedOption } = this.state;
    const { groupoptions } = this.state;
    const {selectedbyoptions }= this.state;
    const {sportbyoptions }= this.state;
    const {Priorityoptions_to} = this.state;
    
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
  let userOptions2 = JSON.parse(localStorage.getItem("activeUsers")).map(i => {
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
          <span className="d-blll">
            {i.first_name ? `${i.first_name} ${i.last_name}` : i.email}
        </span>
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
        <Card className="mb-0 add-task-portion">
            <CardBody className="p-0 h-100">
                <div className="h-100">
                    <Row className="no-gutters h-100">
                        <Col  md={12} lg={12} xl={7} className="h-100" >
                          <div className="left-erapper border-right rounded-0 h-100" >
                            <Card className="mb-0">
                                <CardBody className="add-task-header">
                                    <div className="mark-block">
                                        <button className="btn complete-btn btn-custom-transparent-grey d-flex align-items-center">
                                            <span className="svg-block">
                                                <svg width="14" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <path d="M0 6.44669L4.79421 11.2501L14 2.05337L12.6784 0.75L4.79421 8.62499L1.30334 5.13414L0 6.44669Z" fill="black"/>
                                                </svg>
                                            </span>
                                            <span>
                                            Mark Completed</span>
                                        </button>
                                        {/* <button className="btn btn-custom-transparent-grey d-flex align-items-center">
                                            <span className="svg-block">
                                                <svg width="14" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <path d="M0 6.44669L4.79421 11.2501L14 2.05337L12.6784 0.75L4.79421 8.62499L1.30334 5.13414L0 6.44669Z" fill="black"/>
                                                </svg>
                                            </span>
                                            <span>
                                            Confirm Complete</span>
                                        </button> */}
                                        {/* <button className="btn  btn-custom-transparent-grey incomplete-btn d-flex align-items-center">
                                            <span className="svg-block">
                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M11.1768 10.234L11.3536 10.4108L11.1768 10.5876L10.5876 11.1768L10.4108 11.3536L10.234 11.1768L6 6.94274L1.76597 11.1768L1.58919 11.3536L1.41241 11.1768L0.823223 10.5876L0.646447 10.4108L0.823223 10.234L5.05726 6L0.823223 1.76597L0.646447 1.58919L0.823223 1.41241L1.41241 0.823223L1.58919 0.646446L1.76597 0.823223L6 5.05726L10.234 0.823223L10.4108 0.646446L10.5876 0.823223L11.1768 1.41241L11.3536 1.58919L11.1768 1.76597L6.94274 6L11.1768 10.234Z" fill="black" stroke="black" stroke-width="0.5"/>
                                                </svg>
                                            </span>
                                            <span>
                                            Mark incomplete</span>
                                        </button> */}
                                    </div>
                                    <div className="confirm-block">
                                        <div className="inner-wrapper owner-block">
                                            <div className="label-blk ">
                                             <h5 className="mb-0">Owner</h5>
                                            </div>
                                            <div className="select-tag mark-1  select-arrow-blue">
                                            <Select
                                                className="React flex-fill "
                                                // classNamePrefix="select"
                                                // name="lead"
                                                components={{DropdownIndicator }}
                                                placeholder=" "
                                                options={userOptions2}
                                                // value={leader}
                                                // onChange={(e) => leaderChange(e)}
                                                />
                                            </div>
                                            <div className="need-to-confirm">
                                                <h5 className="mb-0">Need To Confirm ?
                                                </h5>
                                                <div className="checkmark c-pointer">
                                                    {ComonIcons.checkmark_ts}
                                                </div>
                                            </div>
                                            <div className="select-tag mark-2  select-arrow-blue">
                                            <Select
                                                value={Priorityoptions_to}
                                                options={Priorityoptions}
                                                placeholder="Priority"
                                                onChange={this.Priority_toggle}
                                                components={{DropdownIndicator }}
                                            />
                                            </div>
                                          </div>
                                    </div>
                                    
                                </CardBody>
                            </Card>
                            <Card className="mb-0">
                                <CardBody className="py-0">
                                  <Row className="custom-forms-block">
                                    <Col md={4}>
                                    <FormGroup className="no-gutters hide-border-block ">
                                        <Label for="exampleEmail " className="custom-label" >
                                         Business Name
                                        </Label>
                                        <Input
                                            type="text"
                                            name="businessname"
                                            id="businessname"
                                            placeholder="Enter Business Name"
                                          
                                        />
                                    </FormGroup>
                                     </Col>
                                     <Col md={4}>
                                    <FormGroup className="no-gutters hide-border-block arrow-hide-select-tag ">
                                        <Label for="" className="custom-label" >
                                         Assignee
                                        </Label>
                                        <Select
                                            className="React flex-fill"
                                            // classNamePrefix="select"
                                            // name="lead"
                                            placeholder=""
                                            components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                                            options={userOptions}
                                            // value={leader}
                                            // onChange={(e) => leaderChange(e)}
                                            />
                                         </FormGroup>
                                     </Col>
                                     <Col md={4}>
                                        <FormGroup className="no-gutters hide-border-block date-input-cs ">
                                            <Label for="" className="custom-label" >
                                            Due Date
                                            </Label>
                                            <Flatpickr
                                                className="form-control"
                                                placeholder=""
                                                options={{
                                                    altInput: true,
                                                    altFormat: "F j",
                                                    dateFormat: "m-d",
                                                }}
                                                onChange={(date) => {
                                                    
                                                }}
                                                />
                                            </FormGroup>
                                        </Col> 
                                        <Col md={4}>
                                    <FormGroup className="no-gutters ">
                                        <Label for="exampleEmail " className="custom-label" >
                                                Watchers
                                        </Label>
                                        <ul className="watcher-list">
                                                <li className="watcher-element">
                                                    <div className="defaukt-block img-inner-wrapper">
                                                        <div className>
                                                            {ComonIcons.user_cut}
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="watcher-element">
                                                <Dropdown isOpen={this.state.watcher_dropdownOpen_st} toggle={this.watcher_dropdownOpen}>
                                                    <DropdownToggle tag='div'>
                                                    <div className="defaukt-block img-inner-wrapper">
                                                        <div className="full-size-img">
                                                            <img src={userImg} className="img-fluid"  />
                                                        </div>
                                                        <div className="d-hover-block ">
                                                          <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M9.93278 7.17467C11.0987 6.11166 12.6755 4.674 12.8192 1.2394H13.8602V0.208984H0.464844V1.2394H1.50587C1.64958 4.674 3.22631 6.11166 4.39226 7.17467C5.17437 7.88775 5.6169 8.3242 5.6169 9.00183C5.6169 9.67946 5.17437 10.1159 4.39226 10.829C3.22631 11.892 1.64958 13.3297 1.50587 16.7643H0.464844V17.7947H13.8602V16.7643H12.8192C12.6755 13.3297 11.0987 11.892 9.93278 10.829C9.15066 10.1159 8.70814 9.67946 8.70814 9.00183C8.70814 8.3242 9.15066 7.88775 9.93278 7.17467ZM6.64731 12.8637C6.48818 12.8966 6.33098 12.9444 6.17755 13.0078L3.02184 14.3137C3.53719 13.0033 4.36722 12.2462 5.08648 11.5905C5.88917 10.8586 6.64731 10.1674 6.64731 9.00183V12.8637ZM9.23856 11.5905C9.95782 12.2462 10.7878 13.0033 11.3032 14.3136L8.14749 13.0078C7.99406 12.9443 7.83685 12.8965 7.67772 12.8637V9.00183C7.67772 10.1674 8.43587 10.8586 9.23856 11.5905ZM3.00374 3.64369C2.75462 2.99456 2.58258 2.2108 2.53755 1.2394H11.7875C11.7424 2.2108 11.5704 2.99456 11.3213 3.64369H3.00374Z" fill="white"/>
                                                            </svg>

                                                        </div>
                                                    </div>
                                                    </DropdownToggle>
                                                    <DropdownMenu>
                                                            <div className="d-flex align-items-center">
                                                                    <div className="d-inline-flex icons c-pointer">
                                                                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                      <path d="M10 9.41081L9.41081 10L5 5.58919L0.589189 10L0 9.41081L4.41081 5L0 0.589189L0.589189 0L5 4.41081L9.41081 0L10 0.589189L5.58919 5L10 9.41081Z" fill="#FF0000"/>
                                                                      </svg>
                                                                    </div>
                                                                <div className="text-content">Remove Watcher</div>
                                                            </div>
                                                       </DropdownMenu>
                                                    </Dropdown>
                                                    </li>
                                        </ul>
                                    </FormGroup>
                                     </Col>
                                     <Col md={4}>
                                    <FormGroup className="no-gutters  hide-border-block arrow-hide-select-tag">
                                        <Label for="" className="custom-label" >
                                          Waiting on
                                        </Label>
                                        <Select
                                            className="React flex-fill"
                                            // classNamePrefix="select"
                                            // name="lead"
                                            placeholder=""
                                            components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                                            options={userOptions}
                                            // value={leader}
                                            // onChange={(e) => leaderChange(e)}
                                            />
                                         </FormGroup>
                                     </Col>
                                     <Col md={4}>
                                        <FormGroup className="no-gutters hide-border-block ">
                                            <Label for="" className="custom-label" >
                                                Get Back
                                            </Label>
                                            <div className="main-wrapper">
                                            <Input
                                              type="text"
                                              name="Dateinput"
                                                onClick={this.ct_date_pickertoggle}
                                            />
                                            </div>
                                            <div className={`date-picker-tes ${this.state.ct_date_picker ? ' ' : 'd-none '}`}>
                                              <CustomdatePicker />
                                            </div>
                                         </FormGroup>
                                        </Col> 
                                        <Col md={12}>
                                        <FormGroup className="no-gutters description-group ">
                                            <Label for="" className="mb-1" >
                                            Description
                                            </Label>
                                            <Input
                                            type="textarea"
                                            name=""
                                            rows="4"
                                            placeholder="Enter a Description"
                                            />
                                         </FormGroup>
                                        </Col> 
                                  </Row>
                                  <Row>
                                  <Col md={12}>
                                  <div className="app-table task-table head-border select-image-remove horizontal-responsive-table">
                                    
                                    <div className>
                                    <div className="d-flex align-items-center custom-head-table-block" style={{ background: "#ffffff" }}>
                                      <div className="center-align sign-clm d-inline-flex justify-content-center">
                                        {/* <Checkbox
                                          color="primary"
                                          icon={<Check className="vx-icon" size={16} />}
                                          /> */}
                                      <div className="checkmark" onClick= {() => this.CheckedToggle() } >
                                        { this.state.checkmark_stats ? (<>{ComonIcons.checkmark_ts}</>) : (<>{ComonIcons.Check_square}</>)}
                                          {console.log(this.state.checkmark_stats)}
                                      </div>
                                      </div>
                                      <div className="center-align add-sub-task-input">
                                        <FormGroup className="mb-0">
                                            <Input
                                            type="text"
                                            name="businessname"
                                            placeholder="Add New Subtask..."
                                            className="input-bold form-control custom-dynamic-dark"
                                            />
                                        </FormGroup>
                                        </div>
                                    </div>
                                    </div>
                                    
                                    <Table bordered responsive className="mb-0">
                                       
                                        <tbody>
                                          <tr className="" style={{ background: "#ffffff" }}>
                                                <td className="center-align sign-clm border-hide-clm">
                                                      {/* <div className="checkmark">
                                                      <Checkbox
                                                      color="primary"
                                                      icon={<Check className="vx-icon" size={16} />}
                                                      />
                                                      </div>   */}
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
                                                  <span className="f-bold">Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                                  </span>
                                                </td>  
                                                <td className="">
                                                  <div className="main revert justify-content-center">
                                                      <div className="block-1 ml-0">
                                                      <img src={userImg} className="img-fluid img-wrapper" />
                                                      </div>
                                                  </div>
                                                </td>
                                                <td className="user-drp-clm">
                                                  <div className="main justify-content-center  w-100">
                                                      {/* <div className="block-1 mr-0">
                                                      <img src={userImg} className="img-fluid img-wrapper" />
                                                  </div> */}
                                                    <Select
                                                    menuPortalTarget={document.body}
                                                    styles={{ menu: base => ({ ...base, position: 'relative',minWidth:'150px' }) }}
                                                          className="React flex-fill custom-place-holder"
                                                          classNamePrefix="select"
                                                          name="lead"
                                                          placeholder={( <div className="main">
                                                          <div className="block-1 mr-0">
                                                            <img src={userImg} className="img-fluid img-wrapper" />
                                                          </div>
                                                          </div>)}
                                                          options={userOptions}
                                                          // value={leader}
                                                          // onChange={(e) => leaderChange(e)}
                                                        />
                                                  </div>
                                                </td>
                                                <td className="calendar-date-clm ">
                                                  {/* use 'red' class for red text in this column   */}
                                                      <div className="position-relative">
                                                      <Flatpickr
                                                      className="form-control"
                                                      placeholder="Today"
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
                                              </tr>
                                           
                                              <tr className="" style={{ background: "#ffffff" }}>
                                                <td className="center-align sign-clm border-hide-clm">
                                                      {/* <div className="checkmark">
                                                      <Checkbox
                                                      color="primary"
                                                      icon={<Check className="vx-icon" size={16} />}
                                                      />
                                                      </div>   */}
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
                                                  <span className="f-bold">Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                                  </span>
                                                </td>  
                                                <td className="exact-empty-user">
                                                  <div className="main revert justify-content-center">
                                                      <div className="block-1 ml-0">
                                                      <img src={userImg} className="img-fluid img-wrapper" />
                                                      </div>
                                                  </div>
                                                </td>
                                                <td className="user-drp-clm">
                                                  <div className="main justify-content-center  w-100">
                                                      {/* <div className="block-1 mr-0">
                                                      <img src={userImg} className="img-fluid img-wrapper" />
                                                  </div> */}
                                                    <Select
                                                    menuPortalTarget={document.body}
                                                    styles={{ menu: base => ({ ...base, position: 'relative',minWidth:'150px' }) }}
                                                          className="React flex-fill custom-place-holder"
                                                          classNamePrefix="select"
                                                          name="lead"
                                                          placeholder={( <div className="main">
                                                          <div className="block-1 mr-0">
                                                            <img src={userImg} className="img-fluid img-wrapper" />
                                                          </div>
                                                          </div>)}
                                                          options={userOptions}
                                                          // value={leader}
                                                          // onChange={(e) => leaderChange(e)}
                                                        />
                                                  </div>
                                                </td>
                                                <td className="calendar-date-clm   blk-tx custom-tool-tip"   data-tip="12 Hour ago">
                                                  {/* use 'red' class for red text in this column   */}
                                                      <div className="position-relative">
                                                        <Flatpickr
                                                            className="form-control"
                                                            placeholder="Today"
                                                            options={{
                                                                altInput: true,
                                                                altFormat: "F j",
                                                                dateFormat: "m-d",
                                                            }}
                                                            onChange={(date) => {                            
                                                            }}
                                                        />
                                                  </div>
                                                  <ReactTooltip />
                                                </td>
                                              </tr>
                                           


                                             
                                        </tbody>
                                    </Table>
                                    </div>
                                    </Col>
                                  </Row>

                                  
                                </CardBody>
                            </Card>
                            <div className="mt-auto">
                              <Card className="mb-0 ">
                            <CardBody>
                                <Row className="drz-clonic">
                                  <Col md={12}>
                                      <DropzoneBasic />
                                  </Col>
                                </Row>
                            </CardBody>
                            </Card>
                            </div>
                          </div>
                        </Col>
                        <Col  md={12} lg={12} xl={5} >
                          <div className="mb-0 chat-portion">
                            <div className="custom-chat-header">
                              <Card className="mb-0 w-100 ">
                                  <CardBody className="w-100">
                                    <div className="title">
                                      <h5 className="mb-0">
                                        <span className="f-bold">
                                        CREATED:</span><span> Apr 09, 04:23</span>
                                      </h5>
                                        <ul className="list-menu-wrapper">
                                          <li className="element">
                                        <ButtonDropdown isOpen={this.state.chat_refresh} toggle={this.chattoggle}>
                                          <DropdownToggle tag="a" color='primary' className="refresh-btn custom-link active" >
                                              {ComonIcons.chat_refresh}
                                          </DropdownToggle>
                                          <DropdownMenu className="refresh-menu with-card" >
                                          <DropdownItem tag="div" toggle={false} className="w-100">
                                          <div className="">
                                              <h5 className="f-bold mb-1">
                                                Repeat Task
                                              </h5>
                                              <div className="custom-form">
                                              <div  className="main-wrapper">
                                                <div className="text-right ct-block-1">
                                                  <label className="h5 mb-0"> Repeat {' '}:</label>
                                                </div>
                                                <div className="ct-block-2">
                                                  <FormGroup check inline>
                                                    {/* <Input type="radio" name="radio1" />{' '} */}
                                                    <CustomInput type="radio" id="Weekly" name="Repeat" label="Weekly" className="custom-own-radio" /> 
                                                  </FormGroup>
                                                  <FormGroup check inline style={{marginLeft:'20px'}}>
                                                      {/* <Input type="radio" name="radio1" />{' '} */}
                                                      <CustomInput type="radio" id="Monthly" name="Repeat" label="Monthly" className="custom-own-radio" />
                                                  </FormGroup>
                                                </div>
                                                </div>
                                                <div  className="main-wrapper">
                                                <div className="text-right ct-block-1">
                                                  <label className="h5 mb-0">Recur every {' '}:</label>
                                                </div>
                                                <div className="ct-block-2">
                                                    <FormGroup className="mb-0 weekly-input d-inline-flex">
                                                      <Input
                                                        type="text"
                                                        className="mr-25"
                                                      />
                                                  </FormGroup>
                                                    <label className="d-inline-flex"  > {' '} Week</label>
                                                </div>
                                                </div>
                                                <div  className="main-wrapper">
                                                <div className="text-right ct-block-1">
                                                  <label className="h5 mb-0">On {' '}:</label>
                                                </div>
                                                <div className="ct-block-2">
                                                  <ul className="custom-day">
                                                    <li>Su</li>
                                                    <li>Mo</li>
                                                    <li>Tu</li>
                                                    <li>We</li>
                                                    <li>Th</li>
                                                    <li>Fr</li>
                                                    <li>Sa</li>
                                                  </ul>
                                                   {/* <FormGroup className="no-gutters hide-border-block month-selector ">
                                                    <Select
                                                        components={{DropdownIndicator }}
                                                        placeholder=" "
                                                        className="React flex-fill"
                                                        />
                                                         
                                                    </FormGroup>
                                                    <label className="d-inline-flex"  > {' '}Month</label>
                                                     */}
                                                </div>
                                                </div>
                                                <div className="main-wrapper align-items-center mb-1 custom-date-picker">
                                                <div className="text-right ct-block-1">
                                                  <label className="h5 mb-0">Start Date {' '}:</label>
                                                </div>
                                                <div className="ct-block-2">
                                                <Flatpickr
                                                    className="form-control ct-block-date-picker"
                                                    placeholder=" "
                                                    options={{
                                                        altInput: true,
                                                        altFormat: "F j",
                                                        dateFormat: "m-d",
                                                    }}
                                                    onChange={(date) => {
                                                    }}
                                                    />
                                                </div>
                                                </div>
                                                <div className="main-wrapper custom-picker">
                                                <div className="text-right ct-block-1">
                                                  <label className="h5 mb-0">End Date{' '}:</label>
                                                </div>
                                                <div className="ct-block-2">
                                                  <Label className="mb-1 d-inline-flex align-items-center custom-with-light-grey-tx" >
                                                    {/* <Input type="radio" className="" name="radio1" />{' '} */}
                                                    <CustomInput type="radio" id="forever" name="forever" label="Repeat forever" className="custom-own-radio" />
                                                  </Label>
                                                  <div className="label-date-picker mb-1 d-inline-flex align-items-center">
                                                    <div className="d-inline-flex ">
                                                    <Label className="align-items-center custom-with-light-grey-tx">
                                                      {/* <Input type="radio" name="radio1" />{' '} */}
                                                      <CustomInput type="radio" id="Endby" name="Endby" label="End by" className="custom-own-radio" /> 
                                                    </Label>
                                                    </div>
                                                    <div className="custom-date-picker d-inline-flex ml-25">
                                                    <Flatpickr
                                                    className="form-control"
                                                    placeholder=" "
                                                    options={{
                                                        altInput: true,
                                                        altFormat: "F j",
                                                        dateFormat: "m-d",
                                                    }}
                                                    onChange={(date) => {
                                                    }}
                                                    />
                                                    </div>
                                                  </div>
                                                  <div className="label-input-block d-flex align-items-center">
                                                      <div className="d-inline-flex">
                                                        <Label className="d-inline-flex align-items-center mr-1 custom-with-light-grey-tx" >
                                                          {/* <Input type="radio" name="radio1" />{' '} */}
                                                          <CustomInput type="radio" id="Endafter" name="Endafter" label="End after" className="custom-own-radio" /> 
                                                        </Label>
                                                      </div>
                                                      <div className="d-inline-flex align-items-center ct-big-date">
                                                      <FormGroup className="mb-0 weekly-input d-inline-flex mr-25">
                                                        <Input
                                                          type="text"/>
                                                    </FormGroup>
                                                      <label className="d-inline-flex custom-with-light-grey-tx"  > {' '} occurrences</label>
                                                    </div>
                                                  </div>
                                                </div>
                                                </div>
                                              </div>
                                            </div>
                                      
                                          </DropdownItem>
                                          </DropdownMenu>
                                        </ButtonDropdown>
                                          </li>
                                        <li className="element">
                                          <ButtonDropdown isOpen={this.state.chat_menu} toggle={this.chatmenutoggle}>
                                            <DropdownToggle tag="a" className="custom-link active" color='primary'>
                                              {ComonIcons.chat_vertical}
                                            </DropdownToggle>
                                            <DropdownMenu className="link-trash-menu">
                                              <DropdownItem href='/' tag='a' className="link-trash">
                                                <div className="d-flex align-items-center main-block">
                                                  <div className="d-inline-flex icon-block">
                                                    {ComonIcons.chat_delete_icon}
                                                  </div>
                                                  <div className="d-inline-flex">Delete Task</div>
                                                </div>
                                              </DropdownItem>
                                            </DropdownMenu>
                                          </ButtonDropdown>
                                        </li>
                                        <li className="element">
                                          <Link  href="/" className="trash-link custom-link">
                                            {ComonIcons.chat_close}
                                          </Link>
                                        </li>
                                      </ul>
                                    </div>
                                </CardBody>
                              </Card>
                            </div>
                            <div className="chat-custom-wrapper">
                            <div className="chat-card">
                              <Card className="mb-0 w-100 ">
                                <CardBody className="w-100">
                                    <div className="chat-wrapper-block">
                                      <div className="chat-block">
                                      <div className="block-1">
                                          <img src={userImg} className="img-fluid" alt=" " />
                                      </div>
                                      <div className="block-2 flex-grow-1">
                                          <div><span className="f-bold mb-0 h4 mr-1"> Elisa Miklin  </span>
                                           <span className="mb-0 h5 minuts-block">5 minutes</span>
                                          </div>
                                          <h5 className="mb-0">Reset Owner from Elisa Miklin</h5>
                                      </div>
                                      <div className="d-inline-flex like-btn">
                                        {ComonIcons.chat_like}
                                      </div>
                                    </div>
                                  </div>
                                </CardBody>
                              </Card>
                            </div>
                           
                            <div className="chat-card">
                              <Card className="mb-0 w-100 ">
                                <CardBody className="w-100">
                                    <div className="chat-wrapper-block">
                                      <div className="chat-block">
                                      <div className="block-1">
                                          <img src={userImg} className="img-fluid" alt=" " />
                                      </div>
                                      <div className="block-2 flex-grow-1">
                                          <div><span className="f-bold mb-0 h4 mr-1"> Elisa Miklin  </span>
                                           <span className="mb-0 h5 minuts-block">5 minutes</span>
                                          </div>
                                          <h5 className="mb-0">Reset Owner from Elisa Miklin</h5>
                                      </div>
                                      <div className="d-inline-flex like-btn">
                                        {ComonIcons.chat_like}
                                      </div>
                                    </div>
                                  </div>
                                </CardBody>
                              </Card>
                            </div>
                            </div>
                            <div className="custom-chat-footer d-inline-flex">
                              <Card className="mb-0 w-100 ">
                                <CardBody className="w-100">
                                <div className="chat-wrapper-block">
                                      <div className="chat-block">
                                      <div className="block-1">
                                          <img src={userImg} className="img-fluid" alt=" " />
                                      </div>
                                      <div className="block-2 flex-grow-1">
                                          <FormGroup className="mb-0">
                                            <Input
                                              type="text"
                                              name="comment"
                                              id="comment"
                                              placeholder="Comment"
                                            />
                                          </FormGroup>
                                      </div>
                                    </div>
                                  </div>
                                </CardBody>
                              </Card>
                            </div>
                          </div>
                        </Col>
                    </Row>
                </div> 
            </CardBody> 
        </Card>  
      </div>
    );
  }
}

export default AddTasks;
