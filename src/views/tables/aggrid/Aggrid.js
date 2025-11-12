import React from "react";
import {
  Card,
  CardBody,
  Input,
  Button,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle
} from "reactstrap";
import { AgGridReact } from "ag-grid-react";
import { ContextLayout } from "../../../utility/context/Layout";
import { ChevronDown } from "react-feather";
import axios from "axios";
import { Helmet } from "react-helmet";

import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";

import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
import { history } from "../../../history";
import {
  businessApi,
  businessGroupApi,
  fetchUsersApi
} from "../../../redux/actions/apiAction";
import {
  setBusinessId,
  setOneBusiness,
  setFiles,
  setAllBusiness
} from "../../../redux/actions";
import { connect } from "react-redux";

var data = {};
class AggridTable extends React.Component {
  state = {
    data: {},
    id: "",
    rowData: null,
    paginationPageSize: 20,
    currenPageSize: "",
    getPageSize: "",
    defaultColDef: {
      sortable: true,
      editable: true,
      resizable: true,
      suppressMenu: true
    },
    columnDefs: [
      {
        headerName: "Business Name",
        field: "name",
        width: 400,
        pinned: window.innerWidth > 992 ? "left" : false
      },
      {
        headerName: "Current Spend",
        field: "sqr_score"
      },
      {
        headerName: "Daily Spend",
        field: "daily_spend"
      },
      {
        headerName: "Performance",
        field: "performance"
      },
      {
        headerName: "Action center",
        field: "action"
      }
    ]
  };

  async componentDidMount() {
    const businessGroup = await businessGroupApi();
    localStorage.setItem("businessGroup", JSON.stringify(businessGroup));
    const businessList = await businessApi();
    this.props.setAllBusiness(businessList);
    let rowData = businessList;
    JSON.stringify(rowData);
    this.setState({ rowData });

    const activeUsers = await this.props.fetchUsersApi();
    localStorage.setItem("activeUsers", JSON.stringify(activeUsers));
  }

  onGridReady = params => {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.setState({
      currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
      getPageSize: this.gridApi.paginationGetPageSize(),
      totalPages: this.gridApi.paginationGetTotalPages()
    });
  };

  updateSearchQuery = val => {
    this.gridApi.setQuickFilter(val);
  };

  filterSize = val => {
    if (this.gridApi) {
      this.gridApi.paginationSetPageSize(Number(val));
      this.setState({
        currenPageSize: val,
        getPageSize: val
      });
    }
  };

  cellClicked = async e => {
    let id = e.data._id;
    // data = e.data;
    this.props.setBusinessId(id);
    localStorage.setItem("oneBusiness", JSON.stringify(e.data));
    this.props.setOneBusiness(e.data);
    this.props.setFiles(e.data.attachments);
    this.setState({ data: e.data }, () => {
      setTimeout(
        () =>
          history.push({
            pathname: `/businesses/${this.props.businessId}/details`,
            state: { business: e.data }
          }),
        2000
      );
    });
  };

  render() {
    const { rowData, columnDefs, defaultColDef } = this.state;
    const { setBusinessId } = this.props;
    return (
      <React.Fragment>
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>Dashboard - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        {/* <Breadcrumbs
          breadCrumbTitle="Setting Bridge"
          breadCrumbParent=""
          breadCrumbActive="Aggrid Table"
        /> */}
        <Card className="overflow-hidden agGrid-card">
          {/* <Button.Ripple
            color="primary"
            outline
            onClick={() =>
              history.push('/businesses/5fc8fff54312b2ea73f4fbad/details')
            }
          >
            {' '}
            Move To businesses
          </Button.Ripple> */}
          <CardBody className="py-0">
            {this.state.rowData === null ? null : (
              <div className="ag-theme-material w-100 my-2 ag-grid-table">
                <div className="d-flex flex-wrap justify-content-between align-items-center">
                  <div className="mb-1">
                    <UncontrolledDropdown className="p-1 ag-dropdown">
                      <DropdownToggle tag="div">
                        {this.gridApi
                          ? this.state.currenPageSize
                          : "" * this.state.getPageSize -
                            (this.state.getPageSize - 1)}{" "}
                        -{" "}
                        {this.state.rowData.length -
                          this.state.currenPageSize * this.state.getPageSize >
                        0
                          ? this.state.currenPageSize * this.state.getPageSize
                          : this.state.rowData.length}{" "}
                        of {this.state.rowData.length}
                        <ChevronDown className="ml-50" size={15} />
                      </DropdownToggle>
                      <DropdownMenu right>
                        <DropdownItem
                          tag="div"
                          onClick={() => this.filterSize(20)}
                        >
                          20
                        </DropdownItem>
                        <DropdownItem
                          tag="div"
                          onClick={() => this.filterSize(50)}
                        >
                          50
                        </DropdownItem>
                        <DropdownItem
                          tag="div"
                          onClick={() => this.filterSize(100)}
                        >
                          100
                        </DropdownItem>
                        <DropdownItem
                          tag="div"
                          onClick={() => this.filterSize(134)}
                        >
                          134
                        </DropdownItem>
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                  <div className="d-flex flex-wrap justify-content-between mb-1">
                    <div className="table-input mr-1">
                      <Input
                        placeholder="search..."
                        onChange={e => this.updateSearchQuery(e.target.value)}
                        value={this.state.value}
                      />
                    </div>
                    <div className="export-btn">
                      <Button.Ripple
                        color="primary"
                        onClick={() => this.gridApi.exportDataAsCsv()}
                      >
                        Export as CSV
                      </Button.Ripple>
                    </div>
                  </div>
                </div>
                <ContextLayout.Consumer>
                  {context => (
                    <AgGridReact
                      // gridOptions={{
                      //   onCellClicked(e) {
                      //     this.cellClicked(e);
                      //     // history.push(
                      //     //   '/businesses/5fc8fff54312b2ea73f4fbad/details',
                      //     // );
                      //   },
                      // }}
                      gridOptions={{
                        // onCellClicked: (e) => {
                        //   this.cellClicked(e);
                        // },
                        onRowClicked: e => {
                          this.cellClicked(e);
                        }
                      }}
                      rowSelection="multiple"
                      defaultColDef={defaultColDef}
                      columnDefs={columnDefs}
                      rowData={rowData}
                      onGridReady={this.onGridReady}
                      colResizeDefault={"shift"}
                      animateRows={true}
                      floatingFilter={true}
                      pagination={true}
                      paginationPageSize={this.state.paginationPageSize}
                      pivotPanelShow="always"
                      enableRtl={context.state.direction === "rtl"}
                    />
                  )}
                </ContextLayout.Consumer>
              </div>
            )}
          </CardBody>
        </Card>
      </React.Fragment>
    );
  }
}
const mapStateToProps = state => {
  const { businessId } = state.business;
  const { files } = state.file;
  return { businessId, files };
};
export default connect(mapStateToProps, {
  setBusinessId,
  setOneBusiness,
  fetchUsersApi,
  setFiles,
  setAllBusiness
})(AggridTable);
