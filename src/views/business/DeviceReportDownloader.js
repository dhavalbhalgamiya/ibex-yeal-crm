import React,{useState,useCallback} from 'react'
//import { useAutoCallback } from 'hooks.macro';
import {getBusinessAdwordsAndDeviceReport} from '../../api/apiService/methods/index'

const DeviceReportDownloader = (businessid) => {
    let loading = false;
  console.log(businessid)
    loading = true
    getBusinessAdwordsAndDeviceReport(businessid, 'device_report')
    .then(blob =>
    {
      loading = false
    try {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'report.zip');
      document.body.appendChild(link);
      link.click();
    } catch (e) {
      console.log(e);
    }
    })
}



export default DeviceReportDownloader
