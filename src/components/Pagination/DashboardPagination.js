import React from "react";
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";
const DashboardPagination = ({
  count,
  last_page,
  page,
  page_size,
  getPage
}) => {
  const [pages, setPages] = React.useState([]);
  React.useEffect(() => {
    let iterator = 0;
    let allPages = [];
    while (iterator < last_page) {
      allPages.push(iterator + 1);
      iterator++;
    }
    setPages(allPages);
  }, []);

  let pageList = pages.map((item, idx) => {
    return (
      <PaginationItem key={idx} onClick={() => getPage(item)} active={item === page}>
        <PaginationLink>{item}</PaginationLink>
      </PaginationItem>
    );
  });
  return (
    <div className="custom-pagination">
      <div className="d-block text-center textmd-left  d-md-flex justify-content-end align-items-center">
        <div className="h5 mb-0 mb-2 mb-md-0 " style={{ color: "#7a7a7a" }}>
          <span>{page_size * page - 15 + 1}</span>-
          <span>{page_size * page > count ? count : page_size * page}</span> of{" "}
          <span>{count}</span>
        </div>
        <div className="pagination-block mr-0">
          <Pagination className="d-flex">
            <PaginationItem className="prev-item" onClick={() => getPage(1)}>
              <PaginationLink first>
              <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.80615 14.564C7.86327 14.5069 7.90858 14.4392 7.9395 14.3647C7.97041 14.2901 7.98633 14.2102 7.98633 14.1295C7.98633 14.0488 7.97041 13.9688 7.9395 13.8943C7.90858 13.8197 7.86327 13.752 7.80615 13.695L1.48315 7.37198L7.80615 1.04898C7.92139 0.933739 7.98613 0.777445 7.98613 0.614476C7.98613 0.451507 7.92139 0.295212 7.80615 0.179976C7.69092 0.0647392 7.53462 -1.97448e-08 7.37165 -2.68684e-08C7.20868 -3.3992e-08 7.05239 0.0647392 6.93715 0.179976L0.180153 6.93698C0.123037 6.994 0.0777218 7.06173 0.046806 7.13629C0.0158903 7.21084 -2.32069e-05 7.29076 -2.32104e-05 7.37148C-2.32139e-05 7.45219 0.0158903 7.53211 0.046806 7.60666C0.0777217 7.68122 0.123037 7.74895 0.180153 7.80598L6.93715 14.563C6.99411 14.6202 7.06179 14.6655 7.13631 14.6965C7.21083 14.7276 7.29073 14.7436 7.37144 14.7436C7.45216 14.7437 7.53209 14.7279 7.60668 14.6971C7.68127 14.6663 7.74906 14.621 7.80615 14.564Z" fill="black"/>
              </svg>
              </PaginationLink>
            </PaginationItem>
            {pageList}
            <PaginationItem
              className="next-item"
              onClick={() => getPage(last_page)}
            >
              <PaginationLink last>
                <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.180663 0.436023C0.123547 0.493051 0.0782328 0.56078 0.0473169 0.635335C0.0164009 0.709891 0.00048766 0.789811 0.000487664 0.870522C0.000487667 0.951235 0.016401 1.03115 0.0473169 1.10571C0.0782329 1.18027 0.123547 1.248 0.180663 1.30502L6.50366 7.62802L0.180664 13.951C0.0654275 14.0663 0.000686612 14.2226 0.000686619 14.3855C0.000686626 14.5485 0.0654275 14.7048 0.180664 14.82C0.295901 14.9353 0.452197 15 0.615166 15C0.778135 15 0.934431 14.9353 1.04967 14.82L7.80666 8.06302C7.86378 8.006 7.90909 7.93827 7.94001 7.86371C7.97093 7.78915 7.98684 7.70923 7.98684 7.62852C7.98684 7.54781 7.97093 7.46789 7.94001 7.39334C7.90909 7.31878 7.86378 7.25105 7.80666 7.19402L1.04967 0.437022C0.992705 0.379841 0.925029 0.334451 0.850509 0.303449C0.775989 0.272447 0.696083 0.256443 0.615371 0.25635C0.534659 0.256257 0.454726 0.272078 0.380134 0.302908C0.305542 0.333738 0.237757 0.378972 0.180663 0.436023Z" fill="black"/>
                </svg>
              </PaginationLink>
            </PaginationItem>
          </Pagination>
        </div>
      </div>
    </div>
  );
};
export default DashboardPagination;
