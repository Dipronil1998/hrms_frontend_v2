/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { useToast } from '../../../context/toast-context';
import useAPIHandler from '../../../hook/use-api-handler';
import { logger } from '../../../utils/logger';

const EsiReportServices = () => {
    const { fetchData } = useAPIHandler();
      const { showToastMessage } = useToast();
      const [salarylistdata, setSalarylistdata] = useState([]);
      const [rowsPerPage, setRowsPerPage] = useState(5);
      const [currentPage, setCurrentPage] = useState(0);
      const [totalPages, setTotalPages] = useState(0);
      const [searchQuery, setSearchQuery] = useState("");
      const [extarnalinfo,setextarnalinfo]=useState({
        additional_details:{},
        org_details:{}
      })
      const [serchinfo, setSearchinfo] = useState({
        month:null,
        year:null,
      });

   
      const [useInfo, setUserinfo] = useState({});

  useEffect(() => {
 
    // if (count === 1 ) {
     
      getList();
    // }
    
  }, [searchQuery,rowsPerPage,currentPage,serchinfo]);
   const getList = async () => {
  
   
    //   setOpen(false);
     
      const payload = {
        url: `report/esi?month=${serchinfo?.month}&year=${serchinfo?.year}&search=${searchQuery}&pageLimit=${rowsPerPage}&page=${currentPage + 1}`,
        method: "GET",
      };
      fetchData(payload)
        .then((res) => {
          if (res) {
         
            setSalarylistdata(res?.data?.salary);
            setextarnalinfo({
                additional_details:res?.data?.additional_details,
                org_details:res?.data?.org_details
            })
            if(res?.data?.salary?.length>0){
              showToastMessage({
                message: `Data fetch Successfully`,
                color: "success",
              });
            }
            else{
              showToastMessage({
                message: `Attendance not approved for this month`,
                color: "danger",
              });
            }
         
            setTotalPages(res?.data?.metadata?.totalPages);
            // if(res?.data?.metadata?.totalPages>0){
            //   setCout(1);
            // }
            // if ((res?.data?.metadata?.totalPages === 0) && (searchQuery==="")) {
            //   GetSalary();
            // }
          }
        })
        .catch((e) => {
          logger.log(e);
        });
    };

  const handleNextPage = () => {
    if(totalPages){
      setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages - 1));
    }
   
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));
  };

  const handleRowsPerPageChange = (value) => {
    setRowsPerPage(Number(value.target.value));
    setCurrentPage(0);
    getList();
  };


  return {
    // open,
    // setOpen,
    // handleClickOpen,
    // handleClose,
    // openEmployee,
    // handleClickOpenEmployee,
    // handleCloseEmployee,

    salarylistdata,
    rowsPerPage,
    currentPage,
    totalPages,
    handleNextPage,
    handlePreviousPage,
    handleRowsPerPageChange,
    searchQuery,
    setSearchQuery,
    setUserinfo,
    useInfo,
    serchinfo,
    setSearchinfo,
    // UpdatePaySlip,
    // ApprovedSalary,
    // DeleteSalary,
    getList,
    extarnalinfo
  }
}

export default EsiReportServices