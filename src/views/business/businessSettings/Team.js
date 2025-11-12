import React from "react";
import { FormGroup, Row, Col, Label } from "reactstrap";
import Select from "react-select";

//icons
import { ComonIcons } from "../../../contents/commonIcons";

const Team = ({
  userOptions,
  leader,
  leaderChange,
  primarySupport,
  primarySupportChange,
  supporters,
  supportersChange
}) => {
  return (
    <>
      <div className="d-flex mt-50">
        <div className="svg-w-20">{ComonIcons.People}</div>
        <h4 className="mb-0 ml-50 ib-tx-fifth">Team</h4>
      </div>
      <Row className="">
        <Col sm="12" md="12" lg="6" xl="6">
          <div className="w-100 team-lead-label">
            <FormGroup className="no-gutters form-row inner-form-group mr-50 lg-mr-0">
              <Label sm={4} for="lead">
                Lead
              </Label>
              <Col sm={8}>
                <div className="custom-arrow-hide">
                  <Select
                    className="React flex-fill"
                    classNamePrefix="select"
                    name="lead"
                    options={userOptions}
                    value={leader}
                    onChange={e => leaderChange(e)}
                  />
                </div>
              </Col>
            </FormGroup>
          </div>
          <FormGroup className="no-gutters form-row inner-form-group mr-50 lg-mr-0">
            <Label sm={4} for="primary-supporter">
              Primary Supporter
            </Label>
            <Col sm={8}>
              <div className="custom-arrow-hide">
                <Select
                  className="React flex-fill"
                  classNamePrefix="select"
                  name="primary-supporter"
                  options={userOptions}
                  value={primarySupport}
                  onChange={e => primarySupportChange(e)}
                  isClearable={true}
                />
              </div>
            </Col>
          </FormGroup>
        </Col>
        <Col sm="12" md="12" lg="6" xl="6">
          <FormGroup className="multi-select-big custom-arrow-hide supporter-title">
            <Label for="website" className="supporter-label">
              Supporters
            </Label>
            <Select
              className="React flex-fill"
              classNamePrefix="select"
              name="color"
              options={userOptions}
              placeholder=""
              isMulti
              onChange={e => supportersChange(e)}
              value={supporters}
              isClearable={true}
            />
          </FormGroup>
        </Col>
      </Row>
    </>
  );
};

export default Team;
