import React from 'react';
import {
  FormGroup,
  Input,
  Dropdown,
  DropdownMenu,
  DropdownToggle,DropdownItem, Label
} from "reactstrap";
import Select , {components} from 'react-select';
import { ComonIcons } from "../../../contents/commonIcons";
import { ChevronDown } from 'react-feather';
import { Link } from 'react-router-dom';
//constant
import { API_ROOT_IP } from "../../../constant/config";
import Flatpickr from "react-flatpickr";

const Groupbyoptions = [
  { value: 'duedate', label: 'Due Date' },
  { value: 'assignee', label: 'Assignee' },
  { value: 'section', label: 'Section' }
];
const Selectbyoptions = [
  { value: 'Compact', label: 'Compact' },
  { value: 'Expand', label: 'Expand' },
  { value: 'Separate', label: 'Separate' },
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
class FirstHeader extends React.Component {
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
<>
<ul className="first-header with-three-col">
  <li className="action-tab mr-0">
    <div className="action-label">
      <div className="action-th-let "> 
        {/* active class */}
        {ComonIcons.athlet}
      </div>
      <div className="short-select spt-dropdown-blk d-flex h-100 left-64">
        <Dropdown isOpen={this.state.ct_dropdownOpen} toggle={this.ct_toggle}>
        <DropdownToggle
          tag="div"
          className="d-inline-flex align-items-center justify-content-center h-100 px-1 cursor-pointer toggle-btn"
        > <ChevronDown size="20" aria-expanded={this.state.ct_dropdownOpen}  data-toggle="dropdown" />
        </DropdownToggle>
        <DropdownMenu className="spt-dropdown-menu" >
            <DropdownItem tag="div" toggle={false} className="w-100">
          <span>
                {ComonIcons.custom_check_task}
              </span>
              <span>
                  Assign to me  
              </span>
            </DropdownItem>
            <DropdownItem tag="div" toggle={false} className="w-100">
              <span>
                {ComonIcons.custom_check_task}
              </span>
              <span>
              Waiting for me
              </span>
            </DropdownItem> 
        </DropdownMenu>
      </Dropdown>
      </div>
      </div>
    <div className="action-label second  rounded-0 ">
      <div className="action-th-let rounded-0 "> 
        {/* active class */}
        {ComonIcons.user_star}
      </div>
    
    </div>
    <div className="action-label third ">
      <div className="action-th-let rounded-0 "> 
        {/* active class */}
        {ComonIcons.eye}
      </div>
    </div>
  </li>
  <li className="selection-tab ">
    <div className="inner-wrapper">
      <div className="label-blk ml-2">
        <h5>Group By:</h5>
      </div>
      <div className="select-tag  ml-2">
        <Select
          value={groupoptions}
          onChange={this.grouphandleChange}
          options={Groupbyoptions}
          placeholder=" "
        
        />
      </div>
      <div className="select-tag ml-2">
        <Select
          value={selectedbyoptions}
          onChange={this.selectedbyhandleChange}
          options={Selectbyoptions}
         
          placeholder={(
          <div>
            <span className="mr-1">{ComonIcons.subtask}</span>
            <span className="h5 f-normal"> Subtask</span>
          </div>
          )}
        />
      </div>
      <Link className="h5 f-bold ml-2">
          Show Completed 
      </Link>
    </div>
  </li>
</ul>

<ul className="second-header justify-content-end">

<li className="select-box">
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Waiting On"
    options={userOptions}
   
  />
</li>
<li className="select-box">
  <Select
    className="React flex-fill"
    classNamePrefix="select"
    name="lead"
    placeholder="Assignee"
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
<li className="select-box">
<div className="position-relative">
  <Flatpickr
    className="form-control bg-white"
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
</>
);
}
}

export default FirstHeader;
