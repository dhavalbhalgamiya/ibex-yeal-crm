import React, { useEffect, useState } from "react";
import { FormGroup, Row, Col, Input } from "reactstrap";
import Select from "react-select";

import usePlacesAutocomplete, {
  getGeocode,
  getLatLng
} from "use-places-autocomplete";
import useOnclickOutside from "react-cool-onclickoutside";

//choices
import { countriesOptions } from "../../../constant/countries";

//icons
import { ComonIcons } from "../../../contents/commonIcons";
import { MapPin } from "react-feather";

const Address = ({
  address1,
  address2,
  city,
  state,
  zipCode,
  country,
  ...props
}) => {
  // countries options changes
  const choiceChange = e => {
    props.countryChange(e);
  };

  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions
  } = usePlacesAutocomplete({
    debounce: 300
  });

  const ref = useOnclickOutside(() => {
    // When user clicks outside of the component, we can dismiss
    // the searched suggestions by calling this method
    clearSuggestions();
  });

  //input value changes
  const valueChange = e => {
    let val = e.target.value;
    let name = e.target.name;
    switch (name) {
      case "address1":
        setValue(val);
        props.address1Change(val);
        break;
      case "address2":
        props.address2Change(val);
        break;
      case "city":
        props.cityChange(val);
        break;
      case "state":
        props.stateChange(val);
        break;
      case "zipcode":
        props.zipChange(val);
        break;
      default:
        break;
    }
  };

  const handleSelect = ({ description }) => () => {
    // When user selects a place, we can replace the keyword without request data from API
    // by setting the second parameter as "false"
    setValue(description, false);
    const addressArray = description.split(",").reverse();
    if (addressArray.length == 0) {
      // if address is null
    } else {
      // if we get any address
      if (addressArray.length === 1) {
        props.countryChange({ value: addressArray[0], label: addressArray[0] });
      } else if (addressArray.length === 2) {
        props.countryChange({ value: addressArray[0], label: addressArray[0] });
        props.stateChange(addressArray[1]);
      } else {
        props.countryChange({ value: addressArray[0], label: addressArray[0] });
        props.stateChange(addressArray[1]);
        props.cityChange(addressArray[2]);
        let Address = addressArray.slice(3);
        setValue(Address.join(" "));
      }
    }
    // Get latitude and longitude via utility functions
    getGeocode({ address: description })
      .then(results => getLatLng(results[0]))
      .then(({ lat, lng }) => {})
      .catch(error => {});
  };

  /**
   * this function will be called to render the ddress suggestion
   * this function will return the suggested address in the form of a list
   */
  const renderSuggestions = () =>
    data.map(suggestion => {
      const {
        id,
        structured_formatting: { main_text, secondary_text }
      } = suggestion;

      return (
        <li key={id} onClick={handleSelect(suggestion)}>
          <div className="block-1">
            <MapPin size={15}></MapPin>{" "}
          </div>
          <div className="block-2">
            {" "}
            <strong>{main_text}</strong> <small>{secondary_text}</small>
          </div>
        </li>
      );
    });

  // return Address JSX
  return (
    <>
      <div className="d-flex mt-1">
        <div className="svg-w-20">{ComonIcons.MapPin}</div>
        <h4 className="mb-0 ml-50 ib-tx-fifth">Location</h4>
      </div>
      <Row className="mt-1">
        <Col sm="12">
          {/* <Label for="firstName">First Name</Label> */}
          <FormGroup>
            <div className="country-select-block" ref={ref}>
              <Input
                type="text"
                name="address1"
                id="firstName"
                placeholder="Street Line"
                disabled={!ready}
                value={value}
                onChange={e => {
                  setValue(e.target.value);
                }}
                maxLength={30}
              />
              {status === "OK" && (
                <ul className="country-block">{renderSuggestions()}</ul>
              )}
            </div>
          </FormGroup>
        </Col>
        {/* <Col sm="12">
          <FormGroup>
            <Label for="firstName">First Name</Label>
            <Input
              type="text"
              name="address2"
              id="firstName"
              placeholder="Street Line 2"
              value={address2}
              onChange={(e) => valueChange(e)}
              maxLength={30}
            />
          </FormGroup>
        </Col> */}
        <Col sm="4">
          <FormGroup>
            {/* <Label for="state">Province / State</Label> */}
            <Input
              type="text"
              name="state"
              id="state"
              placeholder="State"
              maxLength={20}
              value={state}
              onChange={e => valueChange(e)}
            />
          </FormGroup>
        </Col>
        <Col sm="4">
          <FormGroup>
            {/* <Label for="city">City</Label> */}
            <Input
              type="text"
              name="city"
              id="city"
              placeholder="City"
              value={city}
              onChange={e => valueChange(e)}
              maxLength={20}
            />
          </FormGroup>
        </Col>
        <Col sm="4">
          <FormGroup>
            {/* <Label for="zipcode">Postal / Zip Code</Label> */}
            <Input
              type="text"
              name="zipcode"
              id="zipcode"
              placeholder="Zip Code"
              value={zipCode}
              maxLength={10}
              onChange={e => valueChange(e)}
            />
          </FormGroup>
        </Col>
        <Col sm="12">
          <FormGroup className="custom-arrow-hide bottom-to-top-select-drp ">
            <Select
              className="React flex-fill"
              classNamePrefix="select"
              name="countries"
              options={countriesOptions}
              value={country}
              onChange={e => choiceChange(e)}
              placeholder="Country"
              isClearable={true}
            />
          </FormGroup>
        </Col>
      </Row>
    </>
  );
};

export default Address;
