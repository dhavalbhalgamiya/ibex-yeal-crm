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
        {ComonIcons.download}
        <div className>
          <h4 className="mx-1 mt-1 mb-0 f-bold c-pointer">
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
        <CardBody className="p-0">
          <BasicDropzone fileSelected={(i) => this.props.fileSelected(i)} />
        </CardBody>
      </Card>
    );
  }
}

export default DropzoneBasic;
