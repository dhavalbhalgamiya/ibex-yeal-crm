import React from "react";
import { Card, CardBody } from "reactstrap";

import "../../../assets/scss/plugins/extensions/dropzone.scss";
import { connect } from "react-redux";
import FileSelect from "./FileSelect";
import FileList from "./FileList";
import { getAttachments } from "../../../redux/actions/apiAction/filesApi";
import { setFiles, setBusinessId, setParentPath } from "../../../redux/actions";

class File extends React.Component {
  // const { businessId, files, allBusiness } = this.props;
  componentDidMount = async () => {
    let id = window.location.pathname.split("/businesses/")[1].split("/")[0];
    let path = `business/${id}`;
    this.props.setParentPath(path);
    this.props.setBusinessId(id);
    let oneBusiness = this.props.allBusiness.filter(i => i._id === id)[0];
    await this.props.setFiles(oneBusiness.attachments);

    // TODO: store the path
    const bsname = JSON.parse(localStorage.getItem("oneBusiness")).name;
    document.title = `Files - ${bsname} - IBEX`;
    this.props.getAttachments(path);
  };

  render() {
    return this.props.parentPath ? (
      <div className="file-section">
        <Card className="mb-0">
          <CardBody>
            <FileSelect />
            <FileList files={this.props.files} />
          </CardBody>
        </Card>
      </div>
    ) : null;
  }
}

const mapStateToProps = state => {
  return {
    businessId: state.business?.businessId,
    files: state.file.files,
    allBusiness: state.business.allBusiness,
    parentPath: state.file.parentPath
  };
};

export default connect(mapStateToProps, {
  getAttachments,
  setFiles,
  setBusinessId,
  setParentPath
})(File);
