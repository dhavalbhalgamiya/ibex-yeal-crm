import React from 'react';
import { Pagination, PaginationItem, PaginationLink ,FormGroup ,Input ,Label, CustomInput } from 'reactstrap';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Link } from 'react-feather';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
const CustomdatePicker = () => {
    return(
        <div className="wrapper">
            <div className="date-picker-main-block">
                <div className="custom-date-picker-block">
                    <div className="date-picker-custom-header d-flex justify-content-between w-100 align-items-center">
                        <div className="chevron-link-block">
                            <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.84175 11.8529C6.89191 11.8065 6.9317 11.7513 6.95886 11.6906C6.98602 11.6298 7 11.5647 7 11.4989C7 11.4331 6.98602 11.368 6.95886 11.3072C6.9317 11.2465 6.89191 11.1913 6.84175 11.1449L1.30285 5.99598L6.84175 0.847053C6.93916 0.752492 6.99285 0.626226 6.99133 0.49531C6.9898 0.364393 6.93318 0.239239 6.83359 0.146661C6.734 0.0540839 6.59936 0.00144745 6.45853 2.93858e-05C6.3177 -0.00138868 6.18187 0.0485245 6.08015 0.139075L0.157676 5.64457C0.0567133 5.73847 -2.56402e-07 5.86579 -2.62205e-07 5.99855C-2.68008e-07 6.13132 0.0567133 6.25864 0.157676 6.35254L6.08015 11.8529C6.13007 11.8995 6.18941 11.9365 6.25476 11.9618C6.32011 11.987 6.39018 12 6.46095 12C6.53172 12 6.60179 11.987 6.66714 11.9618C6.73249 11.9365 6.79183 11.8995 6.84175 11.8529Z" fill="#7360FF"/>
                            </svg>
                         </div>
                            <div className="month-name mb-0">
                              May 2021
                            </div>
                            <div className="chevron-link-block">
                            <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.158247 0.147113C0.108089 0.193521 0.0682964 0.248683 0.0411381 0.309431C0.0139798 0.370179 -5.05508e-07 0.435316 -5.02633e-07 0.501101C-4.99757e-07 0.566887 0.0139798 0.632025 0.0411381 0.692773C0.0682964 0.753521 0.108089 0.808683 0.158247 0.855091L5.69715 6.00402L0.158247 11.1529C0.0608388 11.2475 0.00714806 11.3738 0.00867353 11.5047C0.010199 11.6356 0.0668247 11.7608 0.166414 11.8533C0.266003 11.9459 0.400636 11.9986 0.541468 12C0.682301 12.0014 0.818128 11.9515 0.919851 11.8609L6.84232 6.35543C6.94329 6.26153 7 6.13421 7 6.00144C7 5.86868 6.94329 5.74135 6.84232 5.64746L0.91985 0.147113C0.869927 0.100487 0.810587 0.063488 0.745238 0.0382423C0.679889 0.0129957 0.609816 -2.66559e-08 0.539049 -2.35626e-08C0.468281 -2.04692e-08 0.398208 0.0129957 0.332859 0.0382423C0.26751 0.063488 0.20817 0.100487 0.158247 0.147113Z" fill="#7360FF"/>
                            </svg>

                        </div>
                    </div>
                    <div className="grid-container">
                        <div className="grid-item header">
                            Sun
                        </div>
                        <div className="grid-item header">
                            Mon
                        </div>
                        <div className="grid-item header">
                            Tue
                        </div>
                        <div className="grid-item header">
                            Wed
                        </div>
                        <div className="grid-item header">
                            Thr
                        </div>
                        <div className="grid-item header">
                            Fri
                        </div>
                        <div className="grid-item header">
                            Sat
                        </div>

                    {/* date block started */}
                        <div className="grid-item date-header ">
                        1
                        </div>
                        <div className="grid-item date-header">
                        2
                        </div>
                        <div className="grid-item date-header">
                            3
                        </div>
                        <div className="grid-item date-header">
                            4
                        </div>
                        <div className="grid-item date-header">
                        5
                        </div>
                        <div className="grid-item date-header">
                            6
                        </div>
                        <div className="grid-item date-header active">
                        7
                        </div>
                        <div className="grid-item date-header  ">
                        8
                        </div>
                        <div className="grid-item date-header  ">
                        9
                        </div>
                        <div className="grid-item date-header  ">
                            10
                        </div>
                        <div className="grid-item date-header  ">
                            11
                        </div>
                        <div className="grid-item date-header  ">
                        12
                        </div>
                        <div className="grid-item date-header  ">
                            13
                        </div>
                        <div className="grid-item date-header  ">
                        14
                        </div>
                        <div className="grid-item date-header  ">
                        15
                        </div>
                        <div className="grid-item date-header  ">
                        16
                        </div>
                        <div className="grid-item date-header  ">
                            17
                        </div>
                        <div className="grid-item date-header  ">
                            18
                        </div>
                        <div className="grid-item date-header  ">
                        19
                        </div>
                        <div className="grid-item date-header  ">
                            20
                        </div>
                        <div className="grid-item date-header  ">
                        21
                        </div>
                        <div className="grid-item date-header  ">
                        22
                        </div>
                        <div className="grid-item date-header  ">
                        23
                        </div>
                        <div className="grid-item date-header  ">
                        24
                        </div>
                        <div className="grid-item date-header  ">
                            25
                        </div>
                        <div className="grid-item date-header  ">
                        26
                        </div>
                        <div className="grid-item date-header  ">
                            27
                        </div>
                        <div className="grid-item date-header  ">
                        28
                        </div>
                        <div className="grid-item date-header deactive">
                        29
                        </div>
                        <div className="grid-item date-header deactive">
                        30
                        </div>
                        <div className="grid-item date-header deactive">
                            31
                        </div>
                        <div className="grid-item date-header deactive">
                            1
                        </div>
                        <div className="grid-item date-header deactive">
                        2
                        </div>
                        <div className="grid-item date-header deactive">
                            3
                        </div>
                        <div className="grid-item date-header deactive">
                        4
                        </div>
                        <div className="grid-item date-header deactive">
                        5
                        </div>
                        <div className="grid-item date-header deactive">
                        6
                        </div>
                        <div className="grid-item date-header deactive">
                            7
                        </div>
                        <div className="grid-item date-header deactive">
                            8
                        </div>
                        




                        </div>
                </div>
            </div>
            <div className="grid-title">
                <div className="grid-title-wrapper month-name ">
                    <h5 className="f-bold whitespace-pre">Day time (EST) </h5>
                </div>

            <div className="radio-input-block date-picker-color-block  ">
            <FormGroup check  className="custom-input-color-radio pl-0">
                <Label className="d-inline-flex align-items-center ">
                {/* <Input type="radio" name="radio1" />{' '} */}
                <CustomInput type="radio" id="day" name="day" label="Morning" className="custom-own-radio" /> 
                </Label>
            </FormGroup>
            <FormGroup check  className="custom-input-color-radio pl-0">
                <Label className="d-inline-flex align-items-center ">
                {/* <Input type="radio" name="radio1" />{' '} */}
                <CustomInput type="radio" id="midday" name="day" label="Mid-day" className="custom-own-radio" /> 
                </Label>
            </FormGroup>
            <FormGroup check className=" pl-0">
                <Label className="d-inline-flex align-items-center custom-input-color-radio ">
                {/* <Input type="radio" name="radio" />{' '} */}
                <CustomInput type="radio" id="endday" name="day" label="End of day" className="custom-own-radio" /> 
                </Label>
            </FormGroup>
            </div>
            </div>
        </div>
  );
};
export default CustomdatePicker;