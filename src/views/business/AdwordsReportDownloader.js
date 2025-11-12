import React from 'react'
import {getBusinessAdwordsAndDeviceReport} from '../../api/apiService/methods/index'


const AdwordsReportDownloader = ( business ) => {
    let loading = false
  console.log(business);
    loading = true
    getBusinessAdwordsAndDeviceReport(business, 'adwords_report')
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


export default AdwordsReportDownloader
