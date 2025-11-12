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
import { ComonIcons } from "../../../contents/commonIcons";
import { ChevronDown, MinusCircle } from 'react-feather';
import { Link } from 'react-router-dom';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import userImg from "../../../assets/img/portrait/small/avatar-s-9.jpg";
import {
  updateSettingApi,
  accountApi,
  selectedAccounts
} from "../../../redux/actions/apiAction";
import CustomPagination from '../../../components/Pagination/staticPagination'
//constant
import { API_ROOT_IP } from "../../../constant/config";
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
class TableRow extends React.Component {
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


<tr>
<td className="center-align sign-clm border-hide-clm">
    <div className="checkmark">
      {ComonIcons.checkmark_ts}
    </div>
  </td>
  {/* <td className="center-align user-copy-clm border-hide-clm" >
    <div className="main">
      <div className="block-1">
        <img src={userImg} className="img-fluid img-wrapper" />
      </div>
        <div className="block-2">David - AK Copy </div>
    </div>
  </td>  */}
  <td className="center-align content">
 {/* use 'f-bold' class for bold text */}
   
    <span className="">
    {/* use below 'span for image before content */}
        
        {/* <span className="content-svg-span">
            {ComonIcons.redExclanation}
        </span> */}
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
</tr>
   );
}
}

export default TableRow;