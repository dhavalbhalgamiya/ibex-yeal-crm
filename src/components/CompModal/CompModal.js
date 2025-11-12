import React from 'react'
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  Label,
  Input
} from "reactstrap";
function CompModal({inpvalue,toggleModal,modalt,toggleheader,onChange,labelname,inputplaceholder,saveclick,cancelclick}) {
    return (
<Modal
        isOpen={modalt}
        toggle={toggleModal}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={() => toggleModal()}>
          {toggleheader}
        </ModalHeader>
        <ModalBody>
          <Form>
            <Label>{labelname}</Label>
            <Input
              placeholder={inputplaceholder}
              maxLength={25}
              onChange={onChange}
              value={inpvalue}
            />
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={saveclick}>
            Save
          </Button>{" "}
          <Button color="primary" onClick={cancelclick}>
            Cancel
          </Button>{" "}
        </ModalFooter>
      </Modal>
    )
}

export default CompModal
