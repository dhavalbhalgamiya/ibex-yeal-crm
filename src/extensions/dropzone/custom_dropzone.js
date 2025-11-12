import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardBody, CardTitle } from "reactstrap";
import { useDropzone } from "react-dropzone";
import { ComonIcons } from "../../contents/commonIcons";

function BasicDropzone(props) {
  const [files, setFiles] = useState([]);
  const { getRootProps, getInputProps } = useDropzone({
    // accept: "image/*,audio/*,video/*",
    onDrop: (acceptedFiles) => {
      setFiles(
        acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
      props.fileSelected(acceptedFiles);
    },
  });

  const thumbs = files.map((file) => (
    <div className="dz-thumb" key={file.name}>
      <div className="dz-thumb-inner">
        <img src={file.preview} className="dz-img" alt={file.name} />
      </div>
    </div>
  ));

  useEffect(
    () => () => {
      // Make sure to revoke the data uris to avoid memory leaks
      files.forEach((file) => URL.revokeObjectURL(file.preview));
    },
    [files]
  );

  return (
    <section>
      <div {...getRootProps({ className: "dropzone" })}>
        <input {...getInputProps()} />
      
        <div className="d-inline-flex align-items-center">
            <svg width="26" height="32" viewBox="0 0 26 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.8049 13.9283V29.356C22.8049 30.6317 21.8054 31.6657 20.5724 31.6657H2.23244C0.999456 31.6657 0 30.6316 0 29.356V5.18816C0 3.91217 0.999756 2.87842 2.23244 2.87842H12.1245L22.8049 13.9283Z" fill="#BED8FB"/>
            <path d="M4.86379 28.7873C3.63081 28.7873 2.63135 27.7532 2.63135 26.4776V2.30974C2.63129 1.03375 3.63105 0 4.86379 0H14.7558C16.4565 0 25.4362 9.29051 25.4362 11.0499V26.4776C25.4362 27.7532 24.4367 28.7873 23.2038 28.7873H4.86379Z" fill="#DDEAFB"/>
            <path d="M25.4361 11.4611V12.4745C25.4361 10.341 23.8547 8.61085 21.9045 8.61085H19.7551C18.5459 8.61085 17.5653 7.53801 17.5653 6.2152V3.86365C17.5653 1.7301 15.9839 0 14.0337 0H14.96C16.6279 0 18.228 0.725 19.4074 2.01528L23.5941 6.59563C24.7734 7.88585 25.4361 9.63639 25.4361 11.4611Z" fill="#BED8FB"/>
            <path d="M12.095 17.8367V24.6673C12.095 24.9619 12.3246 25.2008 12.6079 25.2008H16.0547C16.338 25.2008 16.5677 24.9619 16.5677 24.6673V17.8367H18.033C18.49 17.8367 18.7188 17.2621 18.3957 16.926L15.1215 13.5206C14.6851 13.0667 13.9776 13.0667 13.5412 13.5206L10.267 16.926C9.94385 17.2621 10.1727 17.8367 10.6297 17.8367H12.095Z" fill="#80B4FB"/>
            <path d="M10.3346 11.646H18.329C18.881 11.646 19.3286 11.1805 19.3286 10.6063V10.5778C19.3286 10.0035 18.881 9.53809 18.329 9.53809H10.3346C9.78248 9.53809 9.33496 10.0035 9.33496 10.5778V10.6063C9.33496 11.1805 9.78248 11.646 10.3346 11.646Z" fill="#80B4FB"/>
            </svg>
          <h4 className="mx-1  mb-0  c-pointer">
            <span className="ib-tx-third">Drop files here or</span>{" "}
            <span className="ib-tx-primary">browse</span>
          </h4>
        </div>
      </div>
      {/* <aside className="thumb-container">{thumbs}</aside> */}
    </section>
  );
}

class DropzoneBasic extends React.Component {
  render() {
    return (
      <Card className="mb-1">
        {/* <CardHeader></CardHeader> */}
        <CardBody className="p-0" >
          <BasicDropzone fileSelected={(i) => this.props.fileSelected(i)} style={{'min-height':'75px'}} />
        </CardBody>
      </Card>
    );
  }
}

export default DropzoneBasic;
