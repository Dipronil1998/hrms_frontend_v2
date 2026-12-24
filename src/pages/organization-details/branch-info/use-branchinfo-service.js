/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-empty */
import  { useEffect, useState } from "react";
import useAPIHandler from "../../../hook/use-api-handler";
import {  useNavigate } from "react-router-dom";

const useBranchInfoService = () => {
  const { fetchData } = useAPIHandler();
  const [branchInfo, setBranchInfo] = useState([]);

  const navigate = useNavigate();
  const fetchOrgDetailsData = async () => {
    try {
      const response = await fetchData({
        url: "organization/org-branch",
        method: "GET",
      });


      if (!response || !response?.data?.length) {
        navigate("/branch");
      }
      setBranchInfo(response?.data?.ownerships);
    } catch (error) {
    
    }
  };
  useEffect(() => {
    fetchOrgDetailsData();
  }, [fetchOrgDetailsData]);

  return {
    fetchOrgDetailsData,
    branchInfo,
  };
};

export default useBranchInfoService;
