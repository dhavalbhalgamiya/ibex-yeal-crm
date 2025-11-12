import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  FormGroup,
  Row,
  Col,
  Input,
  Form,
  Button,
  Label,
} from "reactstrap";
import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
import * as Icon from "react-feather";
import Checkbox from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Check } from "react-feather";
import Select from "react-select";
import { Table } from "reactstrap";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";

//images import
import googleMerchantIco from "../../../assets/img/logo/grid-logo/google-merchant-center.svg";
import analyticsIco from "../../../assets/img/logo/grid-logo/analytics.png";
import shopifyIco from "../../../assets/img/logo/grid-logo/shopify.png";
import facebookadsIco from "../../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../../assets/img/logo/grid-logo/bingads.png";
import adwordsIco from "../../../assets/img/logo/grid-logo/adwords.png";
import { ComonIcons } from "../../../contents/commonIcons";

const SelectOptions = [
  { value: "Option 1", label: "Option 1" },
  { value: "Option 2", label: "Option 2" },
  { value: "Option 3", label: "Option 3" },
  { value: "Option 4", label: "Option 4" },
  { value: "Option 5", label: "Option 5" },
  { value: "Option 6", label: "Option 6" },
  { value: "Option 7", label: "Option 7" },
  { value: "Option 8", label: "Option 8" },
  { value: "Option 9", label: "Option 9" },
  { value: "Option 10", label: "Option 10" },
  { value: "Option 11", label: "Option 11" },
  { value: "Option 12", label: "Option 12" },
  { value: "Option 13", label: "Option 13" },
  { value: "Option 14", label: "Option 14" },
  { value: "Option 15", label: "Option 15" },
];

class Settings extends React.Component {
  state = {
    basicPicker: new Date(),
    dateTimePicker: new Date(),
    humanFriendly: new Date(),
    minMax: new Date(),
    disabledRange: new Date(),
    multipleDates: new Date(),
    rangePicker: new Date(),
    weekNum: new Date(),
    inlinePicker: new Date(),
  };
  constructor(props) {
    super(props);

    this.state = {
      active: false,
    };
  }

  render() {
    let {
      basicPicker,
      dateTimePicker,
      humanFriendly,
      minMax,
      disabledRange,
      multipleDates,
      rangePicker,
      weekNum,
      inlinePicker,
    } = this.state;

    return (
      <div className="business-settings-page">
        {/* <Breadcrumbs
          breadCrumbTitle="Settings"
          breadCrumbParent="Pages"
          breadCrumbActive="Settings"
        /> */}
        <Card className="mb-0">
          <CardBody>
            <Form>
              <Row noGutters>
                <Col xl="4" lg="12">
                  <div className="wrapper-block border-rht">
                    <div className="d-flex align-items-center">
                      {/* <Icon.Briefcase size={20} />  */}
                      <div className="svg-w-20">{ComonIcons.Bag}</div>
                      <h4 className="mb-0 ml-50">Business Information</h4>
                    </div>
                    <Row className="mt-1">
                      <Col sm="12">
                        <FormGroup row>
                          <Label for="exampleEmail" sm={4}>
                            Business Name
                          </Label>
                          <Col sm={8}>
                            <Input
                              type="text"
                              name="name"
                              id="businessname"
                              placeholder="Business Name"
                            />
                          </Col>
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <FormGroup row>
                          <Label sm={4} for="website">
                            Website
                          </Label>
                          <Col sm={8}>
                            <Input
                              type="text"
                              name="name"
                              id="website"
                              placeholder="Website"
                            />
                          </Col>
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <FormGroup row className="align-items-center">
                          <Col sm={4}>
                            <Checkbox
                              color="primary"
                              icon={<Check className="vx-icon" size={16} />}
                              label="Group"
                              defaultChecked={false}
                              className="mr-2"
                            />
                          </Col>
                          <Col sm={8}>
                            <div className="custom-arrow-hide">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </div>
                          </Col>
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <FormGroup className="blogo-ele row align-items-center">
                          <Col sm={3}>
                            <label>Logo</label>
                          </Col>
                          <Col sm={9}>
                            <div className="blogo-wrapper">
                              <div className="d-inline-flex align-items-center">
                                <span className="d-block text-center  mr-1">
                                  (2:1)
                                </span>
                                <div className="blogo-box logo1 mr-1">
                                  <div className="blogo-inner-wrapper logo-1-wrapper">
                                    {/* <img
                                      src="https://via.placeholder.com/190x86.png/666/fff?text=Logo+1"
                                      alt="logo"
                                      className=""
                                    /> */}
                                    {ComonIcons.imgGallery}
                                  </div>
                                </div>
                              </div>
                              <div className="d-inline-flex align-items-center">
                                <span className="d-block text-center mr-1 ">
                                  (1:1)
                                </span>
                                <div className="blogo-box logo2">
                                  <div className="blogo-inner-wrapper logo-2-wrapper">
                                    {/* <img
                                    src="https://via.placeholder.com/105x86.png/666/fff?text=Logo+2"
                                    alt="logo"
                                    className=""
                                  /> */}
                                    {ComonIcons.imgGallery}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Col>
                        </FormGroup>
                      </Col>
                    </Row>
                    <div className="d-flex mt-1">
                      <div className="svg-w-20">{ComonIcons.Telephone}</div>
                      <h4 className="mb-0 ml-50">Contact</h4>
                    </div>
                    <Row className="mt-1">
                      <Col sm="6">
                        <FormGroup>
                          {/* <Label for="firstName">First Name</Label> */}
                          <Input
                            type="text"
                            name="firstName"
                            id="firstName"
                            placeholder="First Name"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="6">
                        <FormGroup>
                          {/* <Label for="lastName">Last Name</Label> */}
                          <Input
                            type="text"
                            name="lastName"
                            id="lastName"
                            placeholder="Last Name"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="6">
                        <FormGroup>
                          {/* <Label for="phone">Phone </Label> */}
                          <Input
                            type="text"
                            name="phone"
                            id="phone"
                            placeholder="Phone"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="6">
                        <FormGroup>
                          {/* <Label for="mobile">Mobile </Label> */}
                          <Input
                            type="text"
                            name="mobile"
                            id="mobile"
                            placeholder="Mobile"
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <div className="d-flex mt-1">
                      <div className="svg-w-20">{ComonIcons.MapPin}</div>
                      <h4 className="mb-0 ml-50">Address</h4>
                    </div>
                    <Row className="mt-1">
                      <Col sm="12">
                        <FormGroup>
                          {/* <Label for="firstName">First Name</Label> */}
                          <Input
                            type="text"
                            name="firstName"
                            id="firstName"
                            placeholder="Street Line 1"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <FormGroup>
                          {/* <Label for="firstName">First Name</Label> */}
                          <Input
                            type="text"
                            name="firstName"
                            id="firstName"
                            placeholder="Street Line 2"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="4">
                        <FormGroup>
                          {/* <Label for="city">City</Label> */}
                          <Input
                            type="text"
                            name="name"
                            id="city"
                            placeholder="City"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="4">
                        <FormGroup>
                          {/* <Label for="state">Province / State</Label> */}
                          <Input
                            type="text"
                            name="name"
                            id="state"
                            placeholder="Province / State"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="4">
                        <FormGroup>
                          {/* <Label for="zipcode">Postal / Zip Code</Label> */}
                          <Input
                            type="text"
                            name="name"
                            id="zipcode"
                            placeholder="Postal / Zip Code"
                          />
                        </FormGroup>
                      </Col>
                      <Col sm="12">
                        <FormGroup className="custom-arrow-hide">
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            defaultValue={SelectOptions[0]}
                            name="color"
                            options={SelectOptions}
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col xl="8" lg="12">
                  <div className="wrapper-block">
                    <div className="d-flex">
                      <div className="svg-w-20">{ComonIcons.Bag}</div>
                      <h4 className="mb-0 ml-50">Business Status</h4>
                    </div>
                    <Row className="mt-1">
                      <Col sm="12">
                        <FormGroup>
                          <div className="pad-20-x">
                            <div
                              className={
                                this.state.active ? "business-active" : ""
                              }
                              onClick={() =>
                                this.setState({ active: !this.state.active })
                              }
                            >
                              <div className="mb-1 d-flex align-items-center">
                                {this.state.active ? (
                                  <Icon.Eye
                                    size={20}
                                    className="mr-2 c-pointer svg-pointer"
                                  />
                                ) : (
                                  <Icon.EyeOff
                                    size={20}
                                    className="mr-2 c-pointer svg-pointer"
                                  />
                                )}
                                <h4 className="mb-0">
                                  Business is active in dashboard
                                </h4>
                              </div>
                            </div>
                          </div>
                        </FormGroup>
                      </Col>
                    </Row>

                    <Row>
                      <Col sm="6">
                        <FormGroup row>
                          <Label sm={4} for="website">
                            <div className="pad-20-lt">
                              Marketing Start Date
                            </div>
                          </Label>
                          <Col sm="8">
                            <Select
                              className="React flex-fill"
                              classNamePrefix="select"
                              defaultValue={SelectOptions[0]}
                              name="color"
                              options={SelectOptions}
                            />
                          </Col>
                        </FormGroup>
                      </Col>
                    </Row>
                    <div className="d-flex">
                      <div className="svg-w-20">{ComonIcons.People}</div>
                      <h4 className="mb-0 ml-50">Team</h4>
                    </div>
                    <Row className="mt-1">
                      <Col sm="6">
                        <FormGroup row>
                          <Label sm={4} for="lead">
                            <div className="pad-20-lt">Lead</div>
                          </Label>
                          <Col sm={8}>
                            <Input
                              type="text"
                              name="name"
                              id="lead"
                              placeholder=""
                            />
                          </Col>
                        </FormGroup>
                        <FormGroup row>
                          <Label sm={4} for="primary-supporter">
                            <div className="pad-20-lt">Primary Supporter</div>
                          </Label>
                          <Col sm={8}>
                            <Input
                              type="text"
                              name="name"
                              id="primary-supporter"
                              placeholder=""
                            />
                          </Col>
                        </FormGroup>
                      </Col>
                      <Col sm="6">
                        <FormGroup className="multi-select-big custom-arrow-hide">
                          {/* <Label for="website">Primary Supporter</Label> */}
                          <Select
                            className="React flex-fill"
                            classNamePrefix="select"
                            defaultValue={SelectOptions[0]}
                            name="color"
                            options={SelectOptions}
                            isMulti
                          />
                        </FormGroup>
                      </Col>
                    </Row>
                    <div className="d-flex align-items-center">
                      <div className="svg-w-20">{ComonIcons.Channel}</div>
                      <h4 className="mb-0 ml-50">Channel Setup</h4>
                    </div>
                    <div className="app-table mt-2">
                      <Table bordered responsive className="businessinfo-tbl">
                        <thead>
                          <tr className="" style={{ background: "#f2f2f2" }}>
                            <th className="chk-col"></th>
                            <th className="channel-col">Channel</th>
                            <th className="accsync-col">Account Sync</th>
                            <th className="url-col">Url</th>
                            <th className="leadconv-col">Lead Conv</th>
                            <th className="purcnv-col">Purchase Conv</th>
                            <th className="limitsqr-col">Limit SQR as of</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={googleMerchantIco} alt="logo" /> Google
                              Ads
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={bingadsIco} alt="logo" /> Microsoft Ads
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                defaultValue={[SelectOptions[3]]}
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                defaultValue={[SelectOptions[2]]}
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={facebookadsIco} alt="logo" /> Facebook
                              Ad
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                defaultValue={[
                                  SelectOptions[2],
                                  SelectOptions[3],
                                ]}
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                defaultValue={[
                                  SelectOptions[2],
                                  SelectOptions[3],
                                ]}
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={shopifyIco} alt="logo" /> Shopify
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={analyticsIco} alt="logo" /> Analytics
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="chk-col">
                              <Checkbox
                                color="primary"
                                icon={<Check className="vx-icon" size={16} />}
                                defaultChecked={false}
                              />
                            </td>
                            <td className="channel-col">
                              <img src={adwordsIco} alt="logo" /> Merchant
                              Center
                            </td>
                            <td className="accsync-col">
                              <Select
                                className="React flex-fill"
                                classNamePrefix="select"
                                defaultValue={SelectOptions[0]}
                                name="color"
                                options={SelectOptions}
                              />
                            </td>
                            <td className="url-col">
                              <Input
                                type="text"
                                name="name"
                                id="website"
                                placeholder="Website"
                              />
                            </td>
                            <td className="leadconv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="purcnv-col">
                              <Select
                                isMulti
                                name="colors"
                                options={SelectOptions}
                                className="React"
                                classNamePrefix="select"
                              />
                            </td>
                            <td className="limitsqr-col">
                              <div className="position-relative">
                                <Flatpickr
                                  className="form-control"
                                  value={humanFriendly}
                                  options={{
                                    altInput: true,
                                    altFormat: "F j",
                                    dateFormat: "m-d",
                                  }}
                                  onChange={(date) => {
                                    this.setState({ humanFriendly: date });
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </Table>
                    </div>
                  </div>
                </Col>
                <Col
                  className="d-flex flex-wrap mt-2 justify-content-end"
                  sm="12"
                >
                  <Button.Ripple className="mr-1" color="primary">
                    Save Changes
                  </Button.Ripple>
                </Col>
              </Row>
            </Form>
          </CardBody>
        </Card>
      </div>
    );
  }
}

export default Settings;
