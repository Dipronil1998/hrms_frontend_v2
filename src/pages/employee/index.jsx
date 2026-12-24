import React from "react";

import GlobalTable from "../../components/global-table-copy";
import { Typography, Button } from "../../ppui";
import { ContentHeading, ContentLayout, ContentTable } from "../style";
import { headers, rows } from "./employee-copy.data";
import { useNavigate } from "react-router-dom";
function EmployeeList() {
  const navigate = useNavigate();
  const employeeCreate = () => {
    const path = `/employee`;
    navigate(path);
  };
  return (
 
      <ContentLayout>
        <ContentHeading>
          <Typography variant="h5" mb="0">
            Employee List
          </Typography>

          <Button color="primary" variant="contained" onClick={employeeCreate}>
            Add Employee
          </Button>
        </ContentHeading>

        <ContentTable>
          <GlobalTable
            headers={headers}
            rows={rows}
            ActiveSort={true}
            searchBox={true}
            columnManagement={true}
            avatar={true}
            stickyHeader="true"
            actionRight={
              <>
                <Button variant="outlined" shape='box'icon={< TbTrash />}>
                  Import Ovetimer
                </Button>
              </>
            }
          />
        </ContentTable>
      </ContentLayout>
  
  );
}

export default EmployeeList;
