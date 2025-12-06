import React from "react";

const paginationStyle = {
  border: "1px solid gray",
  padding: "10px",
  cursor: "pointer",
};
const Pagination = ({ pageNumber, curPage, handlePageSelect }: any) => {
  return (
    <>
      <span
        style={paginationStyle}
        className={curPage === pageNumber ? "page-active" : ""}
        onClick={() => handlePageSelect(pageNumber)}
      >
        {pageNumber}
      </span>


      {/* <div className="custom-pagination">
        <nav>
          <ul className="pagination">
            
            <div className="page-numbers">
              <li className="page-item active">
                <a className="page-link" href="">
                  1
                </a>
              </li>
              <li className="page-item">
                <a className="page-link" href="">
                  2
                </a>
              </li>
              <li className="page-item">
                <a className="page-link" href="">
                  3
                </a>
              </li>
            </div>
            
          </ul>
        </nav>
      </div> */}
    </>
  );
};

export default Pagination;
