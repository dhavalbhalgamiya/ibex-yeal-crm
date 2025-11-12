import React, { useEffect, useState } from "react";
import { Card, CardBody, Table } from "reactstrap";
import { ComonIcons } from "../../contents/commonIcons";
import ActionButton from "../../components/ActionButton/ActionButton";
import { useDispatch, connect, useSelector } from "react-redux";
import CardTitle from "./cardTitle";
import { merchantApi } from "../../redux/actions/apiAction";

const MerchantCenter = props => {
  console.log(props);
  const dispatch = useDispatch();
  let {
    merchantInfoForGoogle,
    merchantInfoForMicro,
    googleValue,
    microsoftValue
  } = useSelector(state => state.merchant);

  let ltemLevelIssueData = [];
  let accountLevelIssuesData = [];
  let newData = [];

  let totalIssueCount = 0;
  let totalIssueForMicrosoftCount = 0;
  let [savedData, setSavedData] = useState("");
  let [googleActive, setGoogleActive] = useState(true);
  let [microActive, setMicroActive] = useState(false);
  let [noData, setNodata] = useState("");
  let [websiteClaim, setWebsiteClaim] = useState();
  let result = [];
  let catalogs = [];

  useEffect(() => {
    let businessId = window.location.pathname
      .split("/businesses/")[1]
      .split("/")[0];
    let savedData = props.allBusiness.filter(i => i._id === businessId)[0];
    // savedData = JSON.parse(localStorage.getItem('oneBusiness'))
    setSavedData(savedData);
    document.title = `Merchant Center - ${savedData.name}}`;
    dispatch(merchantApi(savedData._id, "adword"));
    dispatch(merchantApi(savedData._id, "bing"));
    setNodata("No data available");
  }, [dispatch, merchantApi]);

  if (merchantInfoForGoogle && merchantInfoForGoogle.websiteClaimed) {
    if (!websiteClaim) setWebsiteClaim(merchantInfoForGoogle.websiteClaimed);
  }
  // for products data
  if (merchantInfoForGoogle && merchantInfoForGoogle.products) {
    merchantInfoForGoogle.products.map((item, i) => {
      if (item.itemLevelIssues) ltemLevelIssueData.push(item);
    });
  }
  // for catalos data
  if (merchantInfoForMicro && merchantInfoForMicro.catalogs) {
    catalogs = merchantInfoForMicro.catalogs.reduce((acc, product) => {
      const catalog = acc[product.market] || {};
      const stats = catalog.statistics || {};
      acc[product.market] = {
        channel: "online",
        destination: product.name,
        country: product.market,
        statistics: {
          active: String(Number(stats.active || 0) + product.publishedCount),
          disapproved: String(
            Number(stats.disapproved || 0) + product.rejectedCount
          ),
          expiring: "0",
          pending: "0"
        },
        itemLevelIssues: []
      };
      return acc;
    }, {});
    catalogs = Object.values(catalogs);
  }

  // for display account level issue data
  if (merchantInfoForGoogle && merchantInfoForGoogle.accountLevelIssues) {
    merchantInfoForGoogle.accountLevelIssues.map((item, i) => {
      accountLevelIssuesData.push(item);
    });
  }
  if (ltemLevelIssueData) {
    ltemLevelIssueData.map((val, i) => {
      val.itemLevelIssues.map(d => {
        newData.push(d);
      });
    });
  }
  // for display microsoft tab 2nd table data
  if (merchantInfoForMicro && merchantInfoForMicro.issues) {
    result = [
      ...merchantInfoForMicro.issues
        .reduce((mp, o) => {
          if (!mp.has(o.Message)) mp.set(o.Message, { ...o, count: 0 });
          mp.get(o.Message).count++;
          return mp;
        }, new Map())
        .values()
    ];
    let sortedData = result.sort((a, b) => b.count - a.count);
    result = sortedData;
    result.map(r => {
      totalIssueForMicrosoftCount += r.count;
    });
  }
  if (newData) {
    // for sorting data
    let sortedData = newData.sort((a, b) => b.numItems - a.numItems);
    newData = sortedData;
    sortedData.map(s => {
      totalIssueCount += parseInt(s.numItems);
    });
  }

  //  for showing facebook data
  const handleFacebookData = async (e, savedData) => {
    // dispatch(merchantApi('bing',savedData._id))
    // let tokenData = await getToken();
    // const url = `${API_ROOT_URL}/${savedData._id}?fields=num_detected_items,error_count,error_report,warning_count,num_invalid_items,id,num_deleted_items,errors{total_count,summary,severity,error_type,description,affected_surface`
    // const merchantData = await api('https://api-dev.yaelconsulting.com/public_api/5fc8fff54312b2ea73f4fbad?fields=num_detected_items,error_count,error_report,warning_count,num_invalid_items,id,num_deleted_items,errors{total_count,summary,severity,error_type,description,affected_surfaces}', {}, "get");
    // console.log(merchantData);
  };
  return (
    <div className="merchant-center-wrapper">
      <Card className="mb-0">
        <CardBody className="py-0">
          <div className="merchant-inner-filter-block">
            <ul className="btn-blocks">
              <div
                className="btn-group"
                role="group"
                aria-label="Basic example"
              >
                <ActionButton
                  buttonClass={`btn btn-custom ${googleActive ? "active" : ""}`}
                  buttonIcon={ComonIcons.google}
                  buttonName="Google"
                  // buttonValue={googleValue ? googleValue : ""}
                  buttonValue={googleValue ? ` ( ${googleValue} ) ` : "(0)"}
                  // buttonDisabled={!googleValue?true:false}
                  onClick={() => {
                    // handleGoogleData(savedData)
                    setGoogleActive(true);
                    setMicroActive(false);
                  }}
                />
                <ActionButton
                  buttonClass={`btn btn-custom ${microActive ? "active" : ""}`}
                  buttonIcon={ComonIcons.Microsoft}
                  buttonName="Microsoft"
                  // buttonValue={microsoftValue ? microsoftValue : ""}
                  buttonValue={microsoftValue ? ` ( ${microsoftValue} ) ` : "(0)"}
                  // buttonDisabled={!microsoftValue?true:false}
                  onClick={() => {
                    // handleMicrosoftData(savedData)
                    setMicroActive(true);
                    setGoogleActive(false);
                  }}
                />
                <ActionButton
                  buttonClass="btn btn-custom"
                  buttonIcon={ComonIcons.facebook}
                  buttonName="facebook"
                  buttonValue="(0)"
                  disabled
                  onClick={e => {
                    setMicroActive(false);
                    setGoogleActive(false);
                    handleFacebookData(e, savedData);
                  }}
                />
              </div>
            </ul>
          </div>
        </CardBody>
      </Card>
      <Card className="mb-0 shopping-acc-wrapper">
        <CardBody className="">
          <CardTitle
            card_title="Shopping Account Status"
            card_title_class=""
            card_subtitle="Website Claimed -"
            card_subtitle_class=""
            // card_Link="Yes"
            card_Link={websiteClaim ? "Yes" : "No"}
            card_Link_class={
              websiteClaim
                ? "ib-tx-six ct-border-bottom f-bold title-link green "
                : "ib-tx-six ct-border-bottom f-bold title-link red"
            }
          />
          {/* for Account level issue */}
          {googleActive && accountLevelIssuesData.length > 0 ? (
            <div className="shopping-acc-wrapper ">
            <div className="">
              <CardTitle
                  card_title={`Account Level Issues:`}
                  card_value={
                    accountLevelIssuesData.length
                  }
                  card_title_class=""
                  card_subtitle_block="d-none"
                />
            <div className="app-table merchant-table mt-2 horizontal-responsive-table">
               
              <Table bordered responsive className="businessinfo-tbl">
                <thead>
                  <tr className="" style={{ background: "#f2f2f2" }}>
                    <th className="center-align country-target-clm">
                      Issue Description
                    </th>
                    <th className="text-center common-clm">Severity</th>
                    <th className="common-clm">
                      Link to Google Support
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {
                    googleActive && accountLevelIssuesData
                      ? accountLevelIssuesData.map((item, i) => (
                          <tr key={i}>
                            <td className="country-target-clm f-bold">
                              {item.title ? item.title : "NA"}
                            </td>
                            <td className="text-center">
                              {item.severity ? item.severity : "NA"}
                            </td>
                            <td className="link-to-fix-clm">
                              <a href={`${item.documentation}`} target="_blank">
                                {item ? item.documentation : ""}
                              </a>
                            </td>
                          </tr>
                        ))
                      : ""
                    // <>
                    // {microActive && merchantInfoForMicro && merchantInfoForMicro.catalogs? merchantInfoForMicro.catalogs.map((item, i) => (
                    //   <tr key={i}>
                    //   <td className="country-target-clm f-bold">
                    //   {item.market ? item.market :"NA"}
                    //     </td>
                    //     <td className="text-right">{item.statistics ? (parseInt(item.statistics.active) + parseInt(item.statistics.disapproved) ):0}</td>
                    //     <td className="text-right">{item.publishedCount ? item.publishedCount :"NA"}</td>
                    //     {/* <td className="text-right">{item.rejectedCount ? item.rejectedCount :"NA"}</td> */}
                    //     {/* <td className="text-right">{0}</td>
                    //     <td className="text-right">{0}</td> */}
                    //   </tr>
                    // )):

                    // (
                    //   <tr className='no-data-available'>
                    //     <td
                    //       colSpan='23'
                    //       style={{ padding: '60px', textAlign: 'center' }}
                    //     >
                    //       {noData?noData:""}
                    //     </td>
                    //   </tr>
                    // )

                    // }
                    // </>
                  }
                </tbody>
              </Table>
            </div>
            </div>
            </div>
          ) : (
            ""
          )}
          {/* for country table 2nd */}
          <div className="app-table merchant-table mt-2 horizontal-responsive-table">
            <Table bordered responsive className="businessinfo-tbl">
              <thead>
                <tr className="" style={{ background: "#f2f2f2" }}>
                  <th className="center-align country-target-clm">
                    Country Targeted
                  </th>
                  <th className="text-right common-clm">Total Products</th>
                  <th className="text-right common-clm">Active</th>
                  <th className=" text-right common-clm">Pending</th>
                  <th className=" text-right common-clm">Disapproved</th>
                  <th className="text-right common-clm">Expiring</th>
                </tr>
              </thead>
              <tbody>
                {googleActive &&
                merchantInfoForGoogle &&
                merchantInfoForGoogle.products ? (
                  merchantInfoForGoogle.products.map((item, i) => (
                    <tr key={i}>
                      <td className="country-target-clm f-bold">
                        {item.country ? item.country : "NA"}
                      </td>
                      <td className="text-right">
                        {item.statistics
                          ? parseInt(item.statistics.active) +
                            parseInt(item.statistics.disapproved)
                          : 0}
                      </td>
                      <td className="text-right">
                        {item.statistics ? item.statistics.active : "NA"}
                      </td>
                      <td className="text-right">
                        {item.statistics ? item.statistics.pending : "NA"}
                      </td>
                      <td className="text-right">
                        {item.statistics ? item.statistics.disapproved : "NA"}
                      </td>
                      <td className="text-right">
                        {item.statistics ? item.statistics.expiring : "NA"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                    {microActive && catalogs ? (
                      catalogs.map((item, i) => (
                        <tr key={i}>
                          <td className="country-target-clm f-bold">
                            {item.country ? item.country : "NA"}
                          </td>
                          <td className="text-right">
                            {item.statistics
                              ? parseInt(item.statistics.active) +
                                parseInt(item.statistics.disapproved)
                              : 0}{" "}
                          </td>
                          <td className="text-right">
                            {item.statistics ? item.statistics.active : ""}
                          </td>
                          <td className="text-right">
                            {item.statistics.pending
                              ? item.statistics.pending
                              : "0"}
                          </td>
                          <td className="text-right">
                            {item.statistics.disapproved
                              ? item.statistics.disapproved
                              : "0"}
                          </td>
                          <td className="text-right">
                            {item.statistics.expiring
                              ? item.statistics.expiring
                              : "0 no way"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="no-data-available">
                        <td
                          colSpan="23"
                          style={{ padding: "60px", textAlign: "center" }}
                        >
                          {noData ? noData : ""}
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </Table>
          </div>

          {googleActive ? (
            <div className="shopping-acc-wrapper mt-3">
              <div className="">
                <CardTitle
                  card_title={`Total Issues for Products:`}
                  card_value={
                    googleActive ? totalIssueCount : totalIssueForMicrosoftCount
                  }
                  card_title_class=""
                  card_subtitle_block="d-none"
                />

                <div className="app-table merchant-table mt-2 horizontal-responsive-table">
                  <Table bordered responsive className="businessinfo-tbl">
                    <thead>
                      <tr className="" style={{ background: "#f2f2f2" }}>
                        <th className="center-align severity-clm">Severity</th>
                        <th className=" common-clm issue-clm">Issue Type </th>
                        <th className="common-clm issue-description">
                          Issue Description{" "}
                        </th>
                        <th className="  common-clm action-clm">
                          Action Needed{" "}
                        </th>
                        <th className=" text-right common-clm affected-clm">
                          # Products Affected
                        </th>
                        <th className=" common-clm link-to-fix-clm">
                          Link to Fix
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {googleActive && newData.length > 0 ? (
                        newData.map((item, i) => (
                          <tr key={i}>
                            <td className="severity-clm f-bold">
                              <div
                                className={`block-2 ${
                                  item.servability === "disapproved"
                                    ? "disapprove"
                                    : "unaffected"
                                }`}
                              >
                                {item ? item.servability : ""}
                              </div>
                            </td>
                            <td className=" issue-clm">
                              {item ? item.attributeName : ""}
                            </td>
                            <td className="issue-description">
                              {item ? item.description : ""}
                            </td>
                            <td className=" action-clm f-600">
                              {item ? item.detail : ""}
                            </td>
                            <td className="text-right affected-clm f-600">
                              {item ? item.numItems : ""}
                            </td>
                            <td className="link-to-fix-clm">
                              <a href={`${item.documentation}`} target="_blank">
                                {item ? item.documentation : ""}
                              </a>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr className="no-data-available">
                          <td
                            colSpan="23"
                            style={{ padding: "60px", textAlign: "center" }}
                          >
                            {noData ? noData : ""}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}

          {/* for Microsoft total issue count 4 */}
          {microActive ? (
            <div className="shopping-acc-wrapper mt-3">
              <div className="">
                <CardTitle
                  card_title={`Total Issues for Products: ${
                    googleActive ? totalIssueCount : totalIssueForMicrosoftCount
                  }`}
                  card_title_class=""
                  card_subtitle_block="d-none"
                />
                <div className="app-table merchant-table mt-2 horizontal-responsive-table">
                  <Table bordered responsive className="businessinfo-tbl">
                    <thead>
                      <tr className="" style={{ background: "#f2f2f2" }}>
                        <th className="center-align severity-clm">Severity</th>
                        <th className=" common-clm issue-clm">
                          Issue Description{" "}
                        </th>
                        <th className=" text-right common-clm affected-clm">
                          # Products Affected
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.length > 0 ? (
                        result.map((item, i) => (
                          <tr key={i}>
                            <td className="severity-clm f-bold">
                              <div
                                className={`block-2 ${
                                  item.Type === "Warning"
                                    ? "disapprove"
                                    : "unaffected"
                                }`}
                              >
                                {item ? item.Type : ""}
                              </div>
                            </td>
                            <td>{item.Message ? item.Message : "NA"}</td>
                            <td className="text-right">
                              {item.count ? item.count : "NA"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr className="no-data-available">
                          <td
                            colSpan="23"
                            style={{ padding: "60px", textAlign: "center" }}
                          >
                            {noData ? noData : ""}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </CardBody>
      </Card>
    </div>
  );
};

const mapStateToProps = state => {
  const { allBusiness } = state.business;
  return { allBusiness };
};

export default connect(mapStateToProps, { merchantApi })(MerchantCenter);
