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
import Select ,{components} from 'react-select';
import { ComonIcons } from "../../../contents/commonIcons";
import { ChevronDown, MinusCircle } from 'react-feather';
import { Link } from 'react-router-dom';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import TableRow from '../../business/taskComponent/tableRow'
import userImg from "../../../assets/img/portrait/small/avatar-s-9.jpg";
import {
  updateSettingApi,
  accountApi,
  selectedAccounts
} from "../../../redux/actions/apiAction";
import CustomPagination from '../../../components/Pagination/staticPagination'
//constant
import { API_ROOT_IP } from "../../../constant/config";
const Groupbyoptions = [
  { value: 'duedate', label: 'Due Date' },
  { value: 'assignee', label: 'Assignee' },
  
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
class SecondHeader extends React.Component {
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

        
<ul className="second-header">

{/* use this commented  input  in global task page  */}
{/* <li>
  <FormGroup className="mb-0">
    <Input
      type="text"
      name="name"
      id="businessname"
      placeholder="Business name"
    ></Input>
  </FormGroup>
</li> */}
<li className="search-list">
<div className=" search-table-data w-100">
<FormGroup className="mb-0">
  <Input
    type="text"
    name="name"
    id="businessname"
    placeholder="Search"
    autocomplete="off"
    className="custom-dynamic-dark"
  ></Input>
  <div className="search-icon">
    <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.68415 0C3.44722 0 0 3.26997 0 7.28903C0 11.3083 3.44722 14.5781 7.68415 14.5781C11.9213 14.5781 15.3683 11.3083 15.3683 7.28903C15.3683 3.26997 11.9213 0 7.68415 0ZM7.68415 13.2324C4.22936 13.2324 1.41861 10.5662 1.41861 7.28906C1.41861 4.01192 4.22936 1.34567 7.68415 1.34567C11.1389 1.34567 13.9497 4.01189 13.9497 7.28903C13.9497 10.5662 11.1389 13.2324 7.68415 13.2324Z" fill="#434343"/>
    <path d="M17.2412 15.4034L13.1745 11.5458C12.8974 11.2829 12.4487 11.2829 12.1716 11.5458C11.8945 11.8084 11.8945 12.2345 12.1716 12.4972L16.2383 16.3548C16.3768 16.4862 16.5582 16.5519 16.7398 16.5519C16.9211 16.5519 17.1027 16.4862 17.2412 16.3548C17.5183 16.0921 17.5183 15.666 17.2412 15.4034Z" fill="#434343"/>
    </svg></div>
</FormGroup>
</div>
</li>
 {/* <li  className="select-box" >
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Group by"
    options={userOptions}
   
  />
</li> */}
<li className="select-box">
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Waiting On"
    options={userOptions}
    components={{DropdownIndicator }}
   
  />
</li>
<li className="select-box">
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Assignee"
    components={{DropdownIndicator }}
  />
</li>
{/* <li  className="select-box">
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Section"
    options={userOptions}
  />
</li> */}
<li className="select-box arrow-after">
<div className="position-relative">
  <Flatpickr
    className="form-control bg-white down-arrow-right"
    placeholder="Due Date"
    options={{
      altInput: true,
      altFormat: "F j",
      dateFormat: "m-d",
    }}
    onChange={(date) => {
      
    }}
  />
</div>
</li>

</ul>


);
}
}

export default SecondHeader;
