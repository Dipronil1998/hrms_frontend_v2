/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import useAPIHandler from "../../hook/use-api-handler";
import { logger } from "../../utils/logger";
import { useToast } from "../../context/toast-context";

const Payrollservice = () => {
  const { fetchData } = useAPIHandler();
  const [open, setOpen] = useState(false);
  const handleClickOpen = () => setOpen(true);
  const { showToastMessage } = useToast();

  const [salarylistdata, setSalarylistdata] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [serchinfo, setSearchinfo] = useState({
    month: null,
    year: null,
  });
  const [serchinfoOptions, setSearchinfoOptions] = useState({
    month: null,
    year: null,
  });
  const [count, setCout] = useState(0);
  const [useInfo, setUserinfo] = useState({});
  const handleClose = () => {
    setOpen(false);
    setSearchinfo({
      month: null,
      year: null
    })
  };
  const [openEmployee, setOpenEmployee] = useState(false);

  const handleClickOpenEmployee = (row) => {
    if(row?.payable_days===0){
      const temp = {...row,no_work_for_full_month:true}
      setUserinfo(temp);
    }
    if(row?.payable_days!==0){
      const temp = {...row,no_work_for_full_month:false}
      setUserinfo(temp);
    }

    setOpenEmployee(true);
  };
  const handleCloseEmployee = () => {
    setOpenEmployee(false);
  };

  const GetSalary = async () => {
    const payload = {
      data: { month: serchinfo?.month, year: serchinfo?.year },
      url: "salary",
      method: "POST",
    };
    fetchData(payload)
      .then((res) => {
        if (res?.data?.count>0) {
          getList();
        }
      })
      .catch((e) => {
        logger.log(e);
      });
  };
  useEffect(() => {
 
    if (count === 1 ) {
     
      getList();
    }
    
  }, [searchQuery,rowsPerPage,currentPage]);


  const getList = async (query) => {

 
    setOpen(false);
    const updatedOptions = {
      month: serchinfo?.month ?? serchinfoOptions.month,
      year: serchinfo?.year ?? serchinfoOptions.year,
    };
  
    setSearchinfoOptions(updatedOptions);
   
    const payload = {
      url: `salary?month=${updatedOptions?.month}&year=${updatedOptions?.year}&search=${searchQuery}&pageLimit=${rowsPerPage}&page=${currentPage + 1}`,
      method: "GET",
    };
    
    fetchData(payload)
      .then((res) => {
        if (res) {
       
          setSalarylistdata(res?.data?.data);
          if(res?.data?.data?.length>0){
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
          if(res?.data?.metadata?.totalPages>0){
            setCout(1);
          }
          if ((res?.data?.metadata?.totalPages === 0) && (searchQuery==="")) {
            GetSalary();
          }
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

  const UpdatePaySlip = async (data) => {
    const payload = {
      data: {
        ot_hour: Number(data?.ot_hour) || null,
        tds: Number(data?.tds) || null,
        bonus_amount: Number(data?.bonus_amount) || null,
        incentive_amount: Number(data?.incentive_amount) || null,
        advance_amount: Number(data?.advance_amount) || null,
        canteen: Number(data?.canteen) || null,
        epf_arrear: Number(data?.epf_arrear) || null,
        esic_arrear: Number(data?.esic_arrear) || null,
        gross_arrear: Number(data?.gross_arrear) || null,
        any_other_amt: Number(data?.any_other_amt) || null,
        any_other_deduction: Number(data?.any_other_deduction) || null,
        remarks:data?.remarks,
        no_work_for_full_month:data?.no_work_for_full_month
      },
      url: `salary/${data?.salary_id}`,
      method: "PUT",
    };
    fetchData(payload)
      .then((res) => {
        if (res) {
          handleCloseEmployee();
          getList();
        }
      })
      .catch((e) => {
        logger.log(e);
      });
  };

  const ApprovedSalary = async () => {
    const payload = {
      data: { month: serchinfo?.month, year: serchinfo?.year },
      url: "salary/approve",
      method: "POST",
    };
    fetchData(payload)
      .then((res) => {
        if (res) {
          getList();
          showToastMessage({ message: "Payroll Generate successfully!" });
        }
      })
      .catch((e) => {
        logger.log(e);
      });
  };

  const DeleteSalary = async () => {
    const payload = {
      // data: { month: serchinfo?.month, year: serchinfo?.year },
      url: `salary?month=${serchinfo?.month}&year=${serchinfo?.year}`,
      method: "DELETE",
    };
    fetchData(payload)
      .then((res) => {
        if (res) {
          setCout(0);
          setSalarylistdata([]);
          setTotalPages(0);
          showToastMessage({
            message: "Payroll Deleted successfully!",
            color: "danger",
          });
        }
      })
      .catch((e) => {
        logger.log(e);
      });
  };
  return {
    open,
    setOpen,
    handleClickOpen,
    handleClose,
    openEmployee,
    handleClickOpenEmployee,
    handleCloseEmployee,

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
    UpdatePaySlip,
    ApprovedSalary,
    DeleteSalary,
    getList,
  };
};

export default Payrollservice;
