import React from "react";

import { Table } from "reactstrap";

//images import
import googleMerchantIco from "../../../assets/img/logo/grid-logo/google-merchant-center.svg";
import analyticsIco from "../../../assets/img/logo/grid-logo/analytics-icon.svg";
import shopifyIco from "../../../assets/img/logo/grid-logo/shopify.png";
import facebookadsIco from "../../../assets/img/logo/grid-logo/facebookads.png";
import bingadsIco from "../../../assets/img/logo/grid-logo/microsoft.svg";
import adwordsIco from "../../../assets/img/logo/grid-logo/adwords.png";
import { ComonIcons } from "../../../contents/commonIcons";

//component
import TableRow from "../../../components/TableRow";
const heads = [
  { name: "", classNames: "chk-col" },
  { name: "Channel", classNames: "channel-col" },
  { name: "Account Sync", classNames: "accsync-col" },
  { name: "Url", classNames: "url-col" },
  { name: "Lead Conv", classNames: "leadconv-col" },
  { name: "Purchase Conv", classNames: "purcnv-col" },
  { name: "Limit SQR as of", classNames: "limitsqr-col" },
];

const ChannelSetup = (props) => {
  const {
    allAccounts,
    adWardChange,
    adWardValue,
    merchantValue,
    analyticsValue,
    shopifyValue,
    facebookValue,
    bingValue,
    websiteChange,
    adWardDateChange,
    bingChange,
    bingDateChange,
    facebookChange,
    shopifyChange,
    analyticsChange,
    merchantChange,
  } = props;


// it is used to set table head of the channel
  const tableHead = heads.map((item) => {
    return <th className={item.classNames}>{item.name}</th>;
  });

  return (
    <>
      <div className="d-flex align-items-center">
        <div className="svg-w-20">{ComonIcons.channelchange}</div>
        <h4 className="mb-0 ml-50 ib-tx-fifth mb-25">Channel Setup</h4>
      </div>
      <div className="app-table space-table mt-1 channel-table">
        <Table responsive className="businessinfo-tbl select-apperence-none">
          <thead>
            <tr className="" style={{ background: "#f2f2f2" }}>
              {tableHead}
            </tr>
          </thead>
          <tbody>
            <TableRow
              icon={adwordsIco}
              name="Google Ads"
              className="bg-white"
              disable={["lead", "purchase"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "adwords")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.name,
                          configuration: {
                            googleAdsUrl: i.configuration.googleAdsUrl
                              ? i.configuration.googleAdsUrl
                              : "",
                            startDate: i.configuration.startDate
                              ? i.configuration.startDate
                              : null,
                          },
                          id: i._id,
                          source: 1,
                          type: "adwords",
                        };
                      })
                  : []
              }
              accountChange={(i) => adWardChange(i)}
              accountValue={adWardValue}
              websiteChange={(i) => websiteChange(i)}
              dateChange={(i) => adWardDateChange(i)}
              checked={Object.keys(adWardValue).length ? true : false}
            />
            <TableRow
              icon={bingadsIco}
              name="Microsoft Ads"
              disable={["url"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "bing")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.name,
                          configuration: {
                            leadConversions: i.configuration.leadConversions
                              ? i.configuration.leadConversions
                              : [],
                            purchaseConversions: i.configuration
                              .purchaseConversions
                              ? i.configuration.purchaseConversions
                              : [],
                            startDate: i.configuration.startDate
                              ? i.configuration.startDate
                              : "",
                          },
                          id: i._id,
                          source: 2,
                          type: "bing",
                        };
                      })
                  : []
              }
              accountValue={bingValue}
              accountChange={(i) => bingChange(i)}
              dateChange={(i) => bingDateChange(i)}
              checked={Object.keys(bingValue).length ? true : false}
            />
            <TableRow
              icon={facebookadsIco}
              name="Facebook Ad"
              disable={["url", "date"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "facebook")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.name,
                          configuration: {
                            leadConversions: i.configuration.leadConversions
                              ? i.configuration.leadConversions
                              : [],
                            purchaseConversions: i.configuration
                              .purchaseConversions
                              ? i.configuration.purchaseConversions
                              : [],
                            startDate: i.configuration.startDate
                              ? i.configuration.startDate
                              : "",
                          },
                          id: i._id,
                          source: 3,
                          type: "facebook",
                        };
                      })
                  : []
              }
              accountValue={facebookValue}
              accountChange={(i) => facebookChange(i)}
              checked={Object.keys(facebookValue).length ? true : false}
            />
            <TableRow
              icon={shopifyIco}
              name="Shopify"
              disable={["lead", "purchase", "url", "date"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "shopify")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.external_id,
                          configuration: {
                            startDate: null,
                          },
                          id: i._id,
                          source: 4,
                          type: "shopify",
                        };
                      })
                  : []
              }
              accountValue={shopifyValue}
              accountChange={(i) => shopifyChange(i)}
              checked={Object.keys(shopifyValue).length ? true : false}
            />
            <TableRow
              icon={analyticsIco}
              name=" Analytics"
              disable={["lead", "purchase", "url", "date"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "analytics")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.name,
                          configuration: {
                            startDate: null,
                          },
                          id: i._id,
                          source: 5,
                          type: "analytics",
                        };
                      })
                  : []
              }
              accountValue={analyticsValue}
              accountChange={(i) => analyticsChange(i)}
              checked={Object.keys(analyticsValue).length ? true : false}
            />
            <TableRow
              icon={googleMerchantIco}
              name="Merchant Center"
              disable={["lead", "purchase", "url", "date"]}
              options={
                allAccounts.length
                  ? allAccounts
                      .filter((i) => i.type === "merchant")
                      .map((i) => {
                        return {
                          value: i._id,
                          label: i.name,
                          configuration: {
                            startDate: null,
                          },
                          id: i._id,
                          source: 6,
                          type: "merchant",
                        };
                      })
                  : []
              }
              accountValue={merchantValue}
              accountChange={(i) => merchantChange(i)}
              checked={Object.keys(merchantValue).length ? true : false}
            />
          </tbody>
        </Table>
      </div>
    </>
  );
};

export default ChannelSetup;
