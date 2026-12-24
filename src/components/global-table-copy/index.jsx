import React, { useState } from "react";
import { Avatar, Box, Chip, Flex, Link, Typography } from "../../ppui";
import { logger } from "../../utils/logger.js";
import ColumnVisibility from "./column-visibility.jsx";
import PaginationControls from "./pagination-controls.jsx";
import SearchBox from "./search-box.jsx";
import StatusFilter from "./status-filter.jsx";
import {
  ActionLeft,
  ActionRight,
  Table,
  TableAction,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "./table-style.jsx";
const defaultRowsPerPage = 10;

const GlobalTable = ({
  headers,
  rows,
  ActiveSort,
  TableActionShow = "true",
  searchBox,
  columnManagement,
  avatar,
  stickyHeader,
  setData=()=>{}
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

  // Apply search filter only on visible columns
  const filteredRows = rows.filter((row) =>
    Object.keys(row).some(
      (key) =>
        visibleColumns[key] && // Check if the column is visible
        row[key] != null && // Ensure the value is not null
        row[key].toString().toLowerCase().includes(searchQuery.toLowerCase())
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

  // const goToPage = (page) => {
  //   setCurrentPage(page);
  // };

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
      {TableActionShow && (
        <TableAction>
          <ActionLeft>
            {ActiveSort && (
              <StatusFilter
                uniqueStatuses={uniqueStatuses}
                onStatusFilter={handleStatusFilter}
              />
            )}
          </ActionLeft>
          <ActionRight>
            {searchBox && <SearchBox onSearch={handleSearch} />}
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
      )}
      <TableContainer>
        <Table>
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
                      className={`${header.isColumnSticky && "columnSticky"} ${stickyHeader && "stickyHeader"}`}
                    >
                      {header.label}
                      {header.isShortable
                        ? sortColumn === header.key
                          ? sortOrder === "asc"
                            ? "↑"
                            : "↓"
                          : "↕"
                        : null}
                    </TableCell>
                  )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedRows.length > 0 ? ( // Check if there are rows to display
              displayedRows.map((row) => (
                <TableRow key={row.id}>
                  {headers.map(
                    (header) =>
                      visibleColumns[header.key] && (
                        <TableCell
                          key={header.key}
                          align={header.align || "left"}
                          className={`${header.isColumnSticky && "columnSticky"}`}
                          onClick={()=>setData(row,displayedRows)}
                        >
                          <>
                            {header.isClickable ? (
                              header.key === "name" ?
                               (
                                <Flex alignItem="center">
                                  {avatar && (
                                    <Avatar
                                      className={"avatarHover"}
                                      size="sm"
                                      initials={row.name
                                        .split(" ")
                                        .map((word) => word.charAt(0))} // Join the initials with a dot
                                      color="secondary"
                                      sx={{ marginInlineEnd: "0.625rem" }}
                                    />
                                  )}
                                  <Box>
                                    <Link
                                      to={row.url}
                                      color="secondary"
                                      underline="hover"
                                    >
                                      {row.name}
                                    </Link>
                                    {row.ecode && (
                                      <>
                                        <br />
                                        <Typography
                                          color={"default"}
                                          colorVariant={"light"}
                                          variant={"body2"}
                                          mb={"0"}
                                        >
                                          {" "}
                                          #{row.ecode}
                                        </Typography>
                                      </>
                                    )}
                                  </Box>
                                </Flex>
                              ) : (
                                <Link
                                  to={row.url}
                                  color="secondary"
                                  underline="hover"
                                
                                >
                                  {row[header.key] ||header.defaultValue}
                                </Link>
                              )
                            ) : header.key === "name" ? (
                              <Flex alignItem="center">
                                {avatar && (
                                  <Avatar
                                    className={"avatarHover"}
                                    size="sm"
                                    initials={row.name
                                      .split(" ")
                                      .map((word) => word.charAt(0))} // Join the initials with a dot
                                    color="secondary"
                                    sx={{ margin: "10px" }}
                                  />
                                )}
                                <Box to={row.url} color="primary">
                                  {row.name}
                                  {row.ecode && (
                                    <>
                                      <br />
                                      <Typography
                                        color={"default"}
                                        colorVariant={"light"}
                                        variant={"body2"}
                                        mb={"0"}
                                      >
                                        {" "}
                                        #{row.ecode}
                                      </Typography>
                                    </>
                                  )}
                                </Box>
                              </Flex>
                            ) : header.key === "status" ? (
                              <Chip
                                color={
                                  row.status === "Active"
                                    ? "success"
                                    : row.status === "Inactive"
                                      ? "danger"
                                      : row.status === "Pending" ||
                                          row.status === "Draft"
                                        ? "warning"
                                        : "default"
                                }
                                dot
                                label={row[header.key] ||header.defaultValue}
                                variant="filled"
                              />
                            ) : header.key === "gender" ? (
                              <Chip
                                color="primary"
                                label={row.gender.charAt(0)}
                                variant="filled"
                                noHover
                              />
                            ) : (
                              row[header.key] ||header.defaultValue
                            )}
                          </>
                        </TableCell>
                      )
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={headers.length}
                  style={{ textAlign: "center" }}
                >
                  {`Oops! We couldn't find any matching results. Feel free to
                  clear your search and try again.`}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {displayedRows.length < 1 &&
          "Oops! We couldn't find any matching results. Feel free to clear your search and try again."}
      </TableContainer>

      <PaginationControls
        rowsPerPage={rowsPerPage}
        handleRowsPerPageChange={handleRowsPerPageChange}
        currentPage={currentPage}
        totalPages={totalPages}
        handleNextPage={handleNextPage}
        handlePreviousPage={handlePreviousPage}
      />
      {/* <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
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
      </div> */}
    </>
  );
};

export default GlobalTable;
