import React, { useState } from "react";
import { Link } from "react-router-dom";

import ColumnVisibility from "./columnVisibility";
import SearchBox from "./searchBox";
import StatusFilter from "./statusFilter"; // Import the new StatusFilter component
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableAction,
  TableHead,
  TableRow,
  ActionLeft,
  ActionRight,
} from "./tableStyle";
import { logger } from "../../utils/logger.js";

const defaultRowsPerPage = 5;

const GlobalTable = ({
  headers,
  rows,
  ActiveSort,
  searchBox,
  columnManagement,
}) => {
  const [sortOrder, setSortOrder] = useState("asc");
  const [sortColumn, setSortColumn] = useState(headers[0]?.key);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All"); // Initial filter status

  // State to manage visibility of each column
  const [visibleColumns, setVisibleColumns] = useState(
    headers.reduce((acc, header) => {
      acc[header.key] = header.isVisible !== false ? header.isVisible : true;
      return acc;
    }, {})
  );

  // Extract unique statuses from rows
  const uniqueStatuses = Array.from(new Set(rows.map((row) => row.status))); // Assuming 'status' is the key in your data

  const handleSort = (columnKey) => {
    const columnHeader = headers.find((header) => header.key === columnKey);
    if (columnHeader && columnHeader.isShortable) {
      const newSortOrder =
        sortColumn === columnKey && sortOrder === "asc" ? "desc" : "asc";
      setSortOrder(newSortOrder);
      setSortColumn(columnKey);
      setCurrentPage(0);
      logger.log(`Sorting by ${columnKey} in ${newSortOrder} order`);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(0); // Reset to the first page on valid search
    logger.log(`Searching for: ${query}`);
  };

  // Apply search filter
  const filteredRows = rows.filter((row) =>
    Object.values(row).some(
      (value) =>
        value != null &&
        value.toString().toLowerCase().includes(searchQuery.toLowerCase()) // Check for null before calling toString
    )
  );

  // Apply status filter
  const statusFilteredRows =
    filterStatus === "All"
      ? filteredRows
      : filteredRows.filter(
          (row) => row.status != null && row.status === filterStatus
        ); // Check for null before filtering by status

  // Apply sorting
  const sortedRows = [...statusFilteredRows].sort((a, b) => {
    if (
      sortColumn &&
      headers.find((header) => header.key === sortColumn)?.isShortable
    ) {
      if (sortOrder === "asc") {
        return a[sortColumn] > b[sortColumn] ? 1 : -1;
      } else {
        return a[sortColumn] < b[sortColumn] ? 1 : -1;
      }
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedRows.length / rowsPerPage);
  const displayedRows = sortedRows.slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage
  );

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(Number(event.target.value));
    setCurrentPage(0);
  };

  const handleCheckboxChange = (key) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectAllChange = (e) => {
    const { checked } = e.target;
    const updatedVisibility = headers.reduce((acc, header) => {
      acc[header.key] = checked;
      return acc;
    }, {});
    setVisibleColumns(updatedVisibility);
  };

  const handleApply = (newVisibility) => {
    setVisibleColumns(newVisibility);
  };

  // New function to handle status filter
  const handleStatusFilter = (status) => {
    setFilterStatus(status);
    setCurrentPage(0); // Reset to the first page when filter changes
  };

  return (
    <>
      <TableAction>
        <ActionLeft>
          {ActiveSort && (
            <div style={{ marginBottom: "1rem" }}>
              <StatusFilter
                uniqueStatuses={uniqueStatuses}
                onStatusFilter={handleStatusFilter}
              />{" "}
              {/* Use the new StatusFilter component */}
            </div>
          )}
        </ActionLeft>
        <ActionRight>
          {/* SearchBox to handle search queries */}
          {searchBox && <SearchBox onSearch={handleSearch} />}

          {/* Conditionally show the column management feature */}
          {columnManagement && (
            <ColumnVisibility
              headers={headers}
              visibleColumns={visibleColumns}
              handleCheckboxChange={handleCheckboxChange}
              handleSelectAllChange={handleSelectAllChange}
              onApply={handleApply}
            />
          )}
        </ActionRight>
      </TableAction>

      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {headers.map(
                (header) =>
                  visibleColumns[header.key] && (
                    <TableCell
                      key={header.key}
                      isHeader
                      align={header.align || "left"}
                      onClick={() => handleSort(header.key)}
                      style={{
                        cursor: header.isShortable ? "pointer" : "default",
                      }}
                    >
                      {header.label}
                      {header.isShortable
                        ? sortColumn === header.key
                          ? sortOrder === "asc"
                            ? "↑"
                            : "↓"
                          : "↑↓"
                        : null}
                    </TableCell>
                  )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedRows.map((row) => (
              <TableRow key={row.id}>
                {headers.map(
                  (header) =>
                    visibleColumns[header.key] && (
                      <TableCell
                        key={header.key}
                        align={header.align || "left"}
                      >
                        {header.key === "status" ? (
                          <div
                            style={{
                              padding: "5px",
                              borderRadius: "4px",
                              backgroundColor:
                                row.status === "Active"
                                  ? "lightgreen"
                                  : "lightcoral",
                            }}
                          >
                            {row[header.key]}
                          </div>
                        ) : header.isClickable ? (
                          <Link
                            to={row.url}
                            style={{
                              color: "blue",
                              textDecoration: "underline",
                            }}
                          >
                            {row[header.key]}
                          </Link>
                        ) : (
                          row[header.key]
                        )}
                      </TableCell>
                    )
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="rowsPerPage">Rows per page:</label>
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
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "1rem",
        }}
      >
        <button onClick={handlePreviousPage} disabled={currentPage === 0}>
          Previous
        </button>
        <span>
          Page {currentPage + 1} of {totalPages}
        </span>
        <button
          onClick={handleNextPage}
          disabled={(currentPage + 1) * rowsPerPage >= sortedRows.length}
        >
          Next
        </button>
      </div>

      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}
      >
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index)}
            style={{
              margin: "0 5px",
              fontWeight: currentPage === index ? "bold" : "normal",
              border: "1px solid #007BFF",
              borderRadius: "4px",
              padding: "5px 10px",
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </>
  );
};

export default GlobalTable;
