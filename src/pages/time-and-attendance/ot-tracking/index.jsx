import React,{useState} from 'react'
import { headers, rows } from './ot.data';
import GlobalTable from '../../../components/global-table';
import {  ContentLayout, ContentTable,  } from '../../style';
import {  Button,    Dialog,    FabButton, Typography } from '../../../ppui';
import {  TbTrash } from 'react-icons/tb';
import OverTimeDetails from './over-time';

function OtTracking() {
  const [openEmployee, setOpenEmployee] = useState(false);
  
      const handleClickOpenEmployee = () => {
        setOpenEmployee(true);
      }
      const handleCloseEmployee = () => {
     
        setOpenEmployee(false);
    
      };
    
  return (
    <>
      <ContentLayout>
        {/* <ContentHeading>
          <Typography variant="h5" mb="0">
          Overtime Tracking
          </Typography>
        </ContentHeading> */}

        <ContentTable>
          <GlobalTable
            headers={headers}
            rows={rows}
            ActiveSort={false}
            
            actionLeft={
              <>
               <Typography variant="h5" mb="0">
               Overtime Tracking of January, 2025
                </Typography>
                 
              </>
            }
            actionRight={
              <>
                <Button variant="outlined">
                  Import Ovetimer
                </Button>
                <FabButton variant="outlined" shape='box'icon={< TbTrash />}/>
              </>
            }
            searchBox={true}
            avatar={true}
            stickyHeader="true"
          />
        </ContentTable>
        <Dialog
          title="Salary Details of February, 2025"
          closeButton={true}
          fullWidth
          maxWidth="md"
          buttonName={"Submit"}
          open={openEmployee}
          onClose={handleCloseEmployee}
          onSubmit={(rows) => handleClickOpenEmployee(rows)}
          action={true}
          separator
          bodyScroll
        >
          <OverTimeDetails/>
        </Dialog>
      </ContentLayout>
    </>
  )
}
export default OtTracking;
