import React from "react";
import { FormGroup, Row, Col, Input, Label } from "reactstrap";
import Checkbox from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Check, Download, Trash2, Eye } from "react-feather";
import Select from "react-select";

//icons
import { ComonIcons } from "../../../contents/commonIcons";
import { toastr } from "react-redux-toastr";

//components
import LogoAction from "../../../components/ActionButton/LogoAction";
import { isUrlValid } from "../../../validation/regexValidation";

const BusinessInfo = ({
  buizGrpOptions,
  nameValue,
  webValue,
  group,
  groupChange,
  nameChange,
  webChange,
  image,
  imageSmall,
  imageChange,
  imageSmallChange,
  buizTypeOption,
  type,
  businessTypeChange
}) => {
  const [isChecked, setIsChecked] = React.useState(group ? true : false);
  const [urlError, setUrlError] = React.useState("");
  const businessGrpChange = val => {
    groupChange(val);
  };

  // this function is called when group checkbox in changed in business info
  // this will set the checkbox value
  const checkChange = () => {
    let checkValue = !isChecked;
    setIsChecked(checkValue);
    if (!checkValue) {
      groupChange(null);
    }
  };

  //input value changes
  const valueChange = e => {
    let val = e.target.value;
    let name = e.target.name;
    switch (name) {
      case "businessname":
        nameChange(val);
        break;
      case "website":
        let valid = isUrlValid(val);
        if (valid || val === "") {
          setUrlError("");
        } else {
          setUrlError("Invalid url!");
        }
        webChange(val);
        break;

      default:
        break;
    }
  };

  //file change
  const fileChange = async e => {
    let file = e.target.files[0];
    let type = file.type;
    let name = e.target.name;
    if (type === "image/jpeg" || type === "image/png") {
      let base64 = await blobToData(file);
      if (name === "small-image") {
        imageSmallChange(base64);
      }
      if (name === "large-image") {
        imageChange(base64);
      }
    } else {
      toastr.error("Please select image of jpg or png");
      return false;
    }
  };

  //* Convert resBlob to base64
  const blobToData = blob => {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  };

  return (
    <>
      <div className="d-flex align-items-center">
        {/* <Icon.Briefcase size={20} />  */}
        <div className="svg-w-20">{ComonIcons.Bag}</div>
        <h4 className="mb-0 ml-50 ib-tx-fifth">Business Information</h4>
      </div>
      <Row className="mt-1 no-gutters">
        <Col sm="12">
          <FormGroup className="no-gutters form-row inner-form-group">
            <Label for="exampleEmail" sm={4}>
              Business Name
            </Label>
            <Col sm={8}>
              <Input
                type="text"
                name="businessname"
                id="businessname"
                placeholder="Enter Business Name"
                value={nameValue}
                onChange={e => valueChange(e)}
                maxLength={30}
                required={true}
              />
            </Col>
          </FormGroup>
        </Col>
        <Col sm="12">
          <FormGroup className="no-gutters form-row inner-form-group">
            <Label sm={4} for="website">
              Website
            </Label>
            <Col sm={8}>
              <Input
                type="text"
                name="website"
                id="website"
                placeholder="Enter Website"
                value={webValue}
                onChange={e => valueChange(e)}
                maxLength={40}
              />
              <span style={{ color: "red" }}>{urlError}</span>
            </Col>
          </FormGroup>
        </Col>
        <Col sm="12">
          <FormGroup className=" no-gutters form-row inner-form-group">
            <Label for="exampleEmail" sm={4}>
              Business Type
            </Label>
            <Col sm={8}>
              <div className="custom-arrow-hide">
                <Select
                  className="React flex-fill"
                  classNamePrefix="select"
                  name="color"
                  placeholder="Business Type"
                  options={buizTypeOption}
                  onChange={e => businessTypeChange(e)}
                  value={type}
                  isClearable={true}
                />
              </div>
            </Col>
          </FormGroup>
        </Col>
        <Col sm="12">
          <FormGroup
            row
            className="align-items-center mb-26 form-row no-gutters inner-form-group check-round"
          >
            <Col sm={4}>
              <Checkbox
                color="primary"
                icon={<Check className="vx-icon" size={16} />}
                label="Group"
                className="mr-2"
                checked={isChecked}
                onChange={() => checkChange()}
              />
            </Col>
            <Col sm={8}>
              <div className="custom-arrow-hide">
                {isChecked ? (
                  <Select
                    className="React flex-fill"
                    classNamePrefix="select"
                    name="color"
                    options={buizGrpOptions}
                    placeholder="Option 1"
                    onChange={e => businessGrpChange(e)}
                    value={group}
                    isClearable={true}
                  />
                ) : null}
              </div>
            </Col>
          </FormGroup>
        </Col>
        <Col sm="12">
          <FormGroup className="blogo-ele form-row align-items-top no-gutters inner-form-group">
            <Col sm={3}>
              <label className="pl-0">Logo</label>
            </Col>
            <Col sm={{ size: "8", offset: "1" }}>
              <div className="blogo-wrapper blogo-data">
                <div className="first-blogo">
                  <div className="logo-1-block-wrapper">
                    <span className="d-block text-center title-img-size title-cl color-4352 lh-19">
                      2:1
                    </span>
                    <div className="blogo-box logo1">
                      <div className="blogo-inner-wrapper logo-1-wrapper">
                        {image ? (
                          <>
                            <img
                              src={image}
                              alt=""
                              className=""
                              style={{ width: "100%", height: "100%" }}
                            />
                            <LogoAction
                              trashClicked={() => imageChange("")}
                              url={image}
                            />
                          </>
                        ) : (
                          <>
                            <input
                              type="file"
                              name="large-image"
                              style={{}}
                              className="input-logo"
                              onClick={e => e.target.value === null}
                              onChange={e => fileChange(e)}
                            />
                            {ComonIcons.imgGallery}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="second-blogo">
                  <div className="logo-2-block-wrapper">
                    <span className="d-block text-center logo-1-1 title-img-size title-cl color-4352 lh-19">
                      1:1
                    </span>
                    <div className="blogo-box logo2">
                      <div className="blogo-inner-wrapper logo-2-wrapper">
                        {imageSmall ? (
                          <>
                            <img
                              src={imageSmall}
                              alt=""
                              className=""
                              style={{ width: "100%", height: "100%" }}
                            />
                            <LogoAction
                              trashClicked={() => imageSmallChange("")}
                              url={imageSmall}
                            />
                          </>
                        ) : (
                          <>
                            <input
                              type="file"
                              name="small-image"
                              style={{}}
                              className="input-logo"
                              onClick={e => e.target.value === null}
                              onChange={e => fileChange(e)}
                            />
                            {ComonIcons.imgGallery}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="d-inline-flex ">
                  <div className="logo-1-block-wrapper">
                    <span className="d-block text-center title-img-size title-cl color-4352 lh-19">
                      2:1
                    </span>
                    <div className="blogo-box logo1 mr-1">
                      <div className="blogo-inner-wrapper logo-1-wrapper">
                        {image ? (
                          <>
                            <img
                              src={image}
                              alt=""
                              className=""
                              style={{ width: "100%", height: "100%" }}
                            />
                            <LogoAction
                              trashClicked={() => imageChange("")}
                              url={image}
                            />
                          </>
                        ) : (
                          <>
                            <input
                              type="file"
                              name="large-image"
                              style={{}}
                              className="input-logo"
                              onClick={e => e.target.value === null}
                              onChange={e => fileChange(e)}
                            />
                            {ComonIcons.imgGallery}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-inline-flex ">
                  <div className="logo-2-block-wrapper">
                    <span className="d-block text-center  mr-1 title-img-size title-cl color-4352 lh-19">
                      1:1
                    </span>
                    <div className="blogo-box logo2">
                      <div className="blogo-inner-wrapper logo-2-wrapper">
                        {imageSmall ? (
                          <>
                            <img
                              src={imageSmall}
                              alt=""
                              className=""
                              style={{ width: "100%", height: "100%" }}
                            />
                            <LogoAction
                              trashClicked={() => imageSmallChange("")}
                              url={imageSmall}
                            />
                          </>
                        ) : (
                          <>
                            <input
                              type="file"
                              name="small-image"
                              style={{}}
                              className="input-logo"
                              onClick={e => e.target.value === null}
                              onChange={e => fileChange(e)}
                            />
                            {ComonIcons.imgGallery}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div> */}
              </div>
            </Col>
          </FormGroup>
        </Col>
      </Row>
    </>
  );
};

export default BusinessInfo;
