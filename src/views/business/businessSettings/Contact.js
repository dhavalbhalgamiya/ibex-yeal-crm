import React from "react";
import { FormGroup, Row, Col, Input } from "reactstrap";

//icons
import { ComonIcons } from "../../../contents/commonIcons";
import { validateEmail } from "../../../validation/regexValidation";

const Contact = ({
  firstName,
  firstNameChange,
  lastName,
  lastNameChange,
  phone,
  phoneChange,
  email,
  emailChange
}) => {
  const [emailError, setEmailError] = React.useState("");
  //input value changes
  const valueChange = e => {
    let val = e.target.value;
    if (e.target.name === "firstName") {
      firstNameChange(val);
    }
    if (e.target.name === "lastName") {
      lastNameChange(val);
    }
    if (e.target.name === "phone") {
      phoneChange(val);
    }
    if (e.target.name === "email") {
      let valid = validateEmail(val);
      if (valid || val === "") {
        setEmailError("");
      } else {
        setEmailError("Not a email!");
      }
      emailChange(val);
    }
  };

  // return Contact JSX
  return (
    <>
      <div className="d-flex mt-0 align-items-center">
        <div className="svg-w-20">{ComonIcons.Telephone}</div>
        <h4 className="mb-0 ml-50 ib-tx-fifth">Contact</h4>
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
              value={firstName}
              onChange={e => valueChange(e)}
              maxLength={20}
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
              value={lastName}
              onChange={e => valueChange(e)}
              maxLength={20}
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
              value={phone}
              onChange={e => valueChange(e)}
              maxLength={20}
            />
          </FormGroup>
        </Col>
        <Col sm="6">
          <FormGroup>
            {/* <Label for="mobile">Mobile </Label> */}
            <Input
              type="text"
              name="email"
              id="mobile"
              placeholder="Email"
              value={email}
              onChange={e => valueChange(e)}
              maxLength={30}
            />
            <span style={{ color: "red" }}>{emailError}</span>
          </FormGroup>
        </Col>
      </Row>
    </>
  );
};

export default Contact;
