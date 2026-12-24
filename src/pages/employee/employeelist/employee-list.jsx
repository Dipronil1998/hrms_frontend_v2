import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GlobalTable from "../../../components/global-table";
import { Button, Typography } from "../../../ppui";
import {  ContentLayout, ContentTable } from "../../style";
import EmployeeImport from "../employee-import";
import { headers } from "../employee.data";
import EmployeeListService from "./employee-list-service";


function EmployeeList() {
  const {
    emplistdata,
    rowsPerPage,
    currentPage,
    totalPages,
    handleNextPage, 
    handlePreviousPage, 
    handleRowsPerPageChange,
    searchQuery,
    setSearchQuery,
    getEmployeeListFn,
    totalEmployee
  } = EmployeeListService();
  const navigate = useNavigate();

  const employeeCreate = () => {
    const path = `/employee`;
    navigate(path);
  };

  // const FetchDataFromRow = (row) => {
  //   const temp = `/employee/profile/${row?.employee_id}`;
  //   navigate(temp);
  // };
  const [openImportModal, setOpenImportModal] = useState(false);
  const handleOpenImportModal = () => {
    setOpenImportModal(true);
  };
  const handleCloseImportModal = () => {
    setOpenImportModal(false);
  };
  const currentRoute = location.pathname.split('/').pop();

  return (
    <ContentLayout>
      
      <ContentTable>
        <GlobalTable
          headers={headers(currentPage, rowsPerPage)}
          rows={emplistdata}
          ActiveSort={false}
          searchBox={true}
          columnManagement={true}
          avatar={true}
          rowsPerPage={rowsPerPage}
          currentPage={currentPage}
          totalPages={totalPages} // Pass total pages
          handleNextPage={handleNextPage} // Pass next page handler
          handlePreviousPage={handlePreviousPage} // Pass previous page handler
          handleRowsPerPageChange={handleRowsPerPageChange} // Pass rows-per-page handler
          // FetchDataFromRow={FetchDataFromRow}
          stickyHeader="true"
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          maxHeight={true}
          actionLeft={
            <>
            <Typography variant="h5" mb="0">
              Total Number of  Employee : {totalEmployee}
            </Typography>
            </>
          }
          actionRight={
            <>
            {currentRoute==="employee-inactive" ?
            <></>
            :
            <>
              <Button variant="outlined" onClick={handleOpenImportModal}>
                Import
              </Button>
              <Button color="primary" variant="contained" onClick={employeeCreate}>
                Add Employee
              </Button>
              </>
              }
            </>
          }
        />
      </ContentTable>
      <EmployeeImport 
      openImportModal={openImportModal}
      handleOpenImportModal={handleOpenImportModal}
      handleCloseImportModal={handleCloseImportModal}
      getEmployeeListFn={getEmployeeListFn}
      />
    </ContentLayout>
  );
}

export default EmployeeList;
