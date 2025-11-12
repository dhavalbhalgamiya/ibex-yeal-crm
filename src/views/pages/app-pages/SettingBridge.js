import React from "react";
import ControlledTable from "../../tables/react-tables/ControlledTable";
import { Col, Row } from "reactstrap";
import "react-table/react-table.css";
import "../../../assets/scss/plugins/extensions/react-tables.scss";
import AgGrid from "./../../../views/tables/aggrid/Aggrid";
import {Helmet} from 'react-helmet'
class SettingBridge extends React.Component {
  render() {
    return (
      <div className="">
            <Helmet htmlAttributes>
        <html lang="en" />
        <title>SettingBridge - IBEX</title>
        <meta name="description" content="Basic example" />
      </Helmet>
        <Row>
          <Col md={12}>
            <AgGrid />{" "}
          </Col>
        </Row>
      </div>
    );
  }
}
export default SettingBridge;
