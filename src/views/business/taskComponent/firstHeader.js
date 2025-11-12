import React from 'react';
import {
  FormGroup,
  Input,
  Dropdown,
  DropdownMenu,
  DropdownToggle,DropdownItem, Label
} from "reactstrap";
import Select , { components} from 'react-select';
import { ComonIcons } from "../../../contents/commonIcons";
import { ChevronDown } from 'react-feather';
import { Link } from 'react-router-dom';
//constant
import { API_ROOT_IP } from "../../../constant/config";
import { history } from "../../../history";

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
  addTaskClicked = () => {
    let id = window.location.pathname.split("/businesses/")[1].split("/")[0];
    history.push(`/businesses/${id}/tasks/add`);
  };
  render() {
    const { selectedOption } = this.state;
    const { groupoptions } = this.state;
    const {selectedbyoptions }= this.state;
    const {sportbyoptions }= this.state;
   
   
    const DropdownIndicator = props => {
      return (
        <components.DropdownIndicator {...props}>
            <svg  width="16" height="7" viewBox="0 0 16 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.9035 0.158247C14.849 0.10809 14.7842 0.0682969 14.7129 0.0411386C14.6415 0.0139803 14.565 0 14.4878 0C14.4105 0 14.3341 0.0139803 14.2627 0.0411386C14.1914 0.0682969 14.1266 0.10809 14.0721 0.158247L8.02582 5.69715L1.97954 0.158247C1.8685 0.0608388 1.72023 0.00714809 1.5665 0.00867355C1.41276 0.010199 1.2658 0.0668247 1.15708 0.166414C1.04837 0.266003 0.986563 0.400636 0.984898 0.541468C0.983233 0.682301 1.04184 0.818128 1.14818 0.919851L7.61316 6.84232C7.72343 6.94329 7.87295 7 8.02885 7C8.18475 7 8.33427 6.94329 8.44453 6.84232L14.9035 0.919851C14.9582 0.869928 15.0017 0.810588 15.0313 0.745239C15.061 0.67989 15.0762 0.609817 15.0762 0.539049C15.0762 0.468281 15.061 0.398209 15.0313 0.332859C15.0017 0.26751 14.9582 0.20817 14.9035 0.158247Z" fill="#7360FF"/>
            </svg>
        </components.DropdownIndicator>
      );
    };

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
<ul className="first-header">
  <li className="add-plus-block">
      
      <div className>
      <button type='button' class='btn btn-add plus w-100' onClick={() => this.addTaskClicked()}  >
        {/* <span className='block-1'>{ComonIcons.Plus}</span>{' '} */}
        <span className='block-2'>+{' '}Add Task</span>
      </button>
      </div>
      <Dropdown isOpen={this.state.dropdownOpen} toggle={this.toggle}>
      <DropdownToggle
          tag="div"
          className="ct-toggle d-inline-flex align-items-center justify-content-center h-100"
          aria-expanded={this.state.dropdownOpen}  data-toggle="dropdown"
        >
          <svg  width="16" height="7" viewBox="0 0 16 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.9035 0.158247C14.849 0.10809 14.7842 0.0682969 14.7129 0.0411386C14.6415 0.0139803 14.565 0 14.4878 0C14.4105 0 14.3341 0.0139803 14.2627 0.0411386C14.1914 0.0682969 14.1266 0.10809 14.0721 0.158247L8.02582 5.69715L1.97954 0.158247C1.8685 0.0608388 1.72023 0.00714809 1.5665 0.00867355C1.41276 0.010199 1.2658 0.0668247 1.15708 0.166414C1.04837 0.266003 0.986563 0.400636 0.984898 0.541468C0.983233 0.682301 1.04184 0.818128 1.14818 0.919851L7.61316 6.84232C7.72343 6.94329 7.87295 7 8.02885 7C8.18475 7 8.33427 6.94329 8.44453 6.84232L14.9035 0.919851C14.9582 0.869928 15.0017 0.810588 15.0313 0.745239C15.061 0.67989 15.0762 0.609817 15.0762 0.539049C15.0762 0.468281 15.061 0.398209 15.0313 0.332859C15.0017 0.26751 14.9582 0.20817 14.9035 0.158247Z" fill="#7360FF"/>
            </svg>
           {/* <ChevronDown size="14" /> */}
        </DropdownToggle>
        <DropdownMenu className="add-plus-dropdown">
            <DropdownItem className="w-100">Meeting</DropdownItem>
            <DropdownItem className="w-100">Project</DropdownItem>
            <DropdownItem className="w-100">Question</DropdownItem>
            <DropdownItem className="w-100">Idea</DropdownItem>
        </DropdownMenu>
      </Dropdown>
  </li>
  <li className="new-tasks-block">
    <FormGroup className="mb-0 w-100">
      <Input type="text" className="ppt "  id="new tasks" autocomplete="off" placeholder="Create A New Task..." />
    </FormGroup>
  </li>
  <li className="action-tab">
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
          aria-expanded={this.state.ct_dropdownOpen}  data-toggle="dropdown"
       > 


            <svg  width="16" height="7" viewBox="0 0 16 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.9035 0.158247C14.849 0.10809 14.7842 0.0682969 14.7129 0.0411386C14.6415 0.0139803 14.565 0 14.4878 0C14.4105 0 14.3341 0.0139803 14.2627 0.0411386C14.1914 0.0682969 14.1266 0.10809 14.0721 0.158247L8.02582 5.69715L1.97954 0.158247C1.8685 0.0608388 1.72023 0.00714809 1.5665 0.00867355C1.41276 0.010199 1.2658 0.0668247 1.15708 0.166414C1.04837 0.266003 0.986563 0.400636 0.984898 0.541468C0.983233 0.682301 1.04184 0.818128 1.14818 0.919851L7.61316 6.84232C7.72343 6.94329 7.87295 7 8.02885 7C8.18475 7 8.33427 6.94329 8.44453 6.84232L14.9035 0.919851C14.9582 0.869928 15.0017 0.810588 15.0313 0.745239C15.061 0.67989 15.0762 0.609817 15.0762 0.539049C15.0762 0.468281 15.061 0.398209 15.0313 0.332859C15.0017 0.26751 14.9582 0.20817 14.9035 0.158247Z" fill="#7360FF"/>
            </svg>
        {/* <ChevronDown size="20"  /> */}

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
        {/* {ComonIcons.eye} */}
        <svg width="21" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0.214735 5.98462C0.397034 5.74021 4.74059 0 10.2881 0C15.8356 0 20.1794 5.74021 20.3615 5.98439C20.5341 6.21626 20.5341 6.53076 20.3615 6.76263C20.1794 7.00705 15.8356 12.7473 10.2881 12.7473C4.74059 12.7473 0.397034 7.00701 0.214735 6.76283C0.0418415 6.53099 0.0418415 6.21626 0.214735 5.98462ZM10.2881 11.4286C14.3744 11.4286 17.9136 7.61869 18.9613 6.37318C17.915 5.12657 14.3832 1.31867 10.2881 1.31867C6.20197 1.31867 2.66301 5.1279 1.61489 6.37407C2.66122 7.62064 6.193 11.4286 10.2881 11.4286Z" fill="black"/>
      <path d="M10.2881 2.41748C12.5137 2.41748 14.3245 4.19221 14.3245 6.37354C14.3245 8.55488 12.5137 10.3296 10.2881 10.3296C8.0625 10.3296 6.25175 8.55488 6.25175 6.37354C6.25175 4.19221 8.0625 2.41748 10.2881 2.41748ZM10.2881 9.01089C11.7719 9.01089 12.979 7.8278 12.979 6.37354C12.979 4.91928 11.7719 3.73619 10.2881 3.73619C8.80433 3.73619 7.59723 4.91928 7.59723 6.37354C7.59723 7.8278 8.80429 9.01089 10.2881 9.01089Z" fill="black"/>
      </svg>

      </div>
    </div>
  </li>
  <li className="selection-tab ">
    <div className="inner-wrapper">
      <div className="label-blk ">
        <h5>Group By:</h5>
      </div>
      <div className="select-tag grupby-select-tag">
        <Select
          value={groupoptions}
          onChange={this.grouphandleChange}
          options={Groupbyoptions}
          placeholder=" "
          components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
        />
      </div>
      <div className="select-tag ml-1  ">
        <Select
          value={selectedbyoptions}
          onChange={this.selectedbyhandleChange}
          options={Selectbyoptions}
          components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
          placeholder={(
          <div>
            <span className="mr-25">{ComonIcons.subtask}</span>
            <span className="h5 f-normal mb-0"> Subtasks</span>
          </div>
          )}
        />
      </div>
      <Link className="h5 f-bold ml-1 whitespace-pre">
          Show Completed 
      </Link>
    </div>
  </li>
</ul>
</>
);
}
}

export default FirstHeader;
