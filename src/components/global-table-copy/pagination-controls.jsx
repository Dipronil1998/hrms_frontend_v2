import React from "react";

import { Typography } from "../../ppui";
import { Button } from "../../ppui/button";

import {
  PaginationLeft,
  PaginationRight,
  TablePagination,
} from "./table-style";

const PaginationControls = ({
  rowsPerPage,
  handleRowsPerPageChange,
  currentPage,
  totalPages,
  handlePreviousPage,
  handleNextPage,
}) => {
  return (
    <>
      <TablePagination>
        <PaginationLeft>
          <Typography variant="body2" mb="0">
            Rows per page:
          </Typography>
          <select
            id="rowsPerPage"
            value={rowsPerPage}
            onChange={handleRowsPerPageChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </PaginationLeft>

        <PaginationRight>
          <Button
            size="sm"
            variant="outlined"
            onClick={handlePreviousPage}
            disabled={currentPage === 0}
          >
            Previous
          </Button>
          <Typography variant="body2" mb="0">
            Page {currentPage + 1} of {totalPages}
          </Typography>
          <Button
            size="sm"
            variant="outlined"
            onClick={handleNextPage}
            disabled={currentPage + 1 === totalPages}
          >
            Next
          </Button>
        </PaginationRight>
      </TablePagination>
    </>
  );
};

export default PaginationControls;
