import React from 'react';
import { Pagination, PaginationItem, PaginationLink } from 'reactstrap';
import { ChevronLeft, ChevronRight } from 'react-feather';
const SQRPagination = ({
  nCurrentPage,
  sCurrentPage,
  ngramCount,
  sqrCount,
  pagination,
  backNext,
  type,
}) => {
  const nPage = [];
  for (let index = nCurrentPage; index < nCurrentPage + 7; index++) {
    nPage.push(
      <PaginationItem
        active={index === nCurrentPage}
        onClick={() => {
          pagination('ngram', index);
        }}
        key={index}
      >
        <PaginationLink>{index}</PaginationLink>
      </PaginationItem>
    );
  }
  const sPage = [];
  for (let index = sCurrentPage; index < sCurrentPage + 7; index++) {
    sPage.push(
      <PaginationItem
        active={index === sCurrentPage}
        onClick={() => {
          pagination('sqr', index);
        }}
        key={index}
      >
        <PaginationLink>{index}</PaginationLink>
      </PaginationItem>
    );
  }
  return (
    <div className='custom-pagination'>
      <div className='d-block text-center textmd-left  d-md-flex justify-content-end align-items-center'>
        <div className='h5 mb-0 mb-2 mb-md-0 ' style={{ color: '#7a7a7a' }}>
          <span>
            {type === 'ngram'
              ? nCurrentPage
                ? 1 + (nCurrentPage - 1) * 10
                : 1
              : sCurrentPage
              ? 1 + (sCurrentPage - 1) * 100
              : 1}
          </span>
          -
          <span>
            {type === 'ngram'
              ? nCurrentPage
                ? nCurrentPage + nCurrentPage * 10 - nCurrentPage
                : 10
              : nCurrentPage
              ? sCurrentPage + sCurrentPage * 100 - sCurrentPage
              : 100}
          </span>{' '}
          of{' '}
          <span>
            {type === 'ngram'
              ? ngramCount
                ? ngramCount
                : 0
              : sqrCount
              ? sqrCount
              : 0}
          </span>{' '}
          Entries
        </div>
        <div className='pagination-block'>
          <Pagination className='d-flex'>
            <PaginationItem className='prev-item'>
              <PaginationLink
                first
                onClick={
                  type === 'ngram'
                    ? () => {
                        backNext('ngram', 'm');
                      }
                    : () => {
                        backNext('sqr', 'm');
                      }
                }
              >
                <ChevronLeft size={15} />
              </PaginationLink>
            </PaginationItem>
            {type === 'ngram' ? nPage : sPage}

            <PaginationItem className='next-item'>
              <PaginationLink
                last
                onClick={
                  type === 'ngram'
                    ? () => {
                        backNext('ngram', 'p');
                      }
                    : () => {
                        backNext('sqr', 'p');
                      }
                }
              >
                <ChevronRight size={15} />
              </PaginationLink>
            </PaginationItem>
          </Pagination>
        </div>
      </div>
    </div>
  );
};
export default SQRPagination;
