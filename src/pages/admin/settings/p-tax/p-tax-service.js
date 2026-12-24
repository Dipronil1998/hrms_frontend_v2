/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import {
    createSlug,
    getErrorDetailsFn,
    getInputFieldProps,
    parseOnlyNumericValue,
    removeSpecialCharAndNumFn,
    safeToString,
    sliceText,
} from "../../../../utils/common";
import useAPIHandler from "../../../../hook/use-api-handler";
import { logger } from "../../../../utils/logger";
import { PTAX_INITIAL_STATE } from "./p-tax-constant";


const usePTaxService = ({ openSnackbar }) => {
    const [pTax, setPTax] = useState(PTAX_INITIAL_STATE);
    const [pTaxListinfo, setPTaxListinfo] = useState([]);
    const [errors, setErrors] = useState({});
    const [allState, setAllState] = useState([]);

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [resource, setResource] = useState(null);

    //   useEffect(() => {
    //     // Refetch data whenever `page` or `search` changes
    //     setResource(fetchDataWithPromise(HOLIDAY_API.HOLIDAY_LIST.URL));

    //   }, [page, search]);

   



    const { fetchData } = useAPIHandler();


    async function PtaxLists() {
        try {
            const URL = "/admin/p-tax";
            const METHOD = "GET";

            try {
                const result = await fetchData({
                    url: URL,
                    method: METHOD,
                });

                setPTaxListinfo(result.data);
            } catch (err) {
                console.error("Error fetching organizations:", err);
            }
        } catch (error) {
            logger.log(error)
        }
    }

    const fetchAllState = async () => {

        try {
            const response = await fetchData({
                url: '/common/state',
                method: "GET",
            })
            if (response?.status === 'success' && Array.isArray(response?.data)) {
                const mappedData = response?.data?.map((item) => ({
                    id: item?.state_id,
                    name: item?.state_name
                }))
                setAllState(mappedData)
            }
        } catch (error) {
            logger.log(error,"LLL")
        }

    }
    

    // const handleChange = (e, name) => {
    //     let value = e;
    //     if (e && e.target) {
    //         value = e.target.value;
    //         name = e.target.name
    //     }

    //     if (name === "allowanceName") {
    //         value = sliceText(removeSpecialCharAndNumFn(safeToString(value)), 150)
    //     }
    //     let f;
    //     if(name === "allowanceType"){
    //         f = value;
    //     }
        
    //     if (name === "allowanceValue") {
    //         if(f==='percentage'){
    //             value = sliceText(parseOnlyNumericValue(value),3);
    //         }else{
    //             value = sliceText(parseOnlyNumericValue(value),10);
    //         }
    //     }

    //     setAllowance((prevInfo) => ({
    //         ...prevInfo,
    //         [name]: value
    //     }));

    //     const fieldSchema = allowanceSchema.extract(name);
    //     const { error } = fieldSchema.validate(value);
    //     if (!error) {
    //         setErrors((prevErrors) => ({
    //             ...prevErrors,
    //             [name]: error ? error.details[0].message : undefined,
    //         }));
    //     }

    // }

    // function handleBlurFn(e, name) {
    //     let value = e;

    //     if (e && e.target) {
    //         value = e.target.value;
    //     }

    //     const fieldSchema = allowanceSchema.extract(name);
    //     const { error } = fieldSchema.validate(value);

    //     setErrors((prevErrors) => ({
    //         ...prevErrors,
    //         [name]: error ? error.details[0].message : undefined,
    //     }));
    // }



    // const handleSubmit = async () => {
    //     const {
    //         allowanceName,
    //         allowanceType,
    //         allowanceValue,
    //         noWorkNoPay,
    //         isEsiWages,
    //         isEpfWages,
    //         status,
    //     } = allowance;
    //     const { error } = allowanceSchema.validate({
    //         allowanceName,
    //         allowanceType,
    //         allowanceValue,
    //         noWorkNoPay,
    //         isEsiWages,
    //         isEpfWages,
    //         status,
    //     }, {
    //         abortEarly: false
    //     });

    //     if (error && error?.details?.length > 0) {
    //         const validationErrors = error.details.reduce((acc, err) => {
    //             const pathname = err.path.join(".");
    //             acc[pathname] = err.message;
    //             return acc;
    //         }, {});
    //         setErrors(validationErrors);
    //     } else {
    //         setErrors({});
    //         try {
    //             const url = "/admin/allowance";
    //             const payload = {
    //                 url: url,
    //                 method: 'POST',
    //                 data: {
    //                     allowanceName,
    //                     allowanceType,
    //                     allowanceValue,
    //                     noWorkNoPay,
    //                     isEsiWages,
    //                     isEpfWages,
    //                     status,
    //                     slug: createSlug(allowanceName)
    //                 }
    //             }
    //             const response = await fetchData(payload);

    //             if (response.status === "success") {
    //                 setAllowance(ALLOWANCE_INITIAL_STATE);
    //                 openSnackbar({ message: "Allowance Create Successfully" });
    //                 allowanceLists()
    //             }

    //         } catch (error) {
    //             if (error?.type === "JoiValidationError") {
    //                 const errorsAll = {};
    //                 error?.errors?.reduce((acc, curr) => {
    //                     const { field, message } = curr;

    //                     errorsAll[field] = message;

    //                     return acc;
    //                 });
    //                 openSnackbar({
    //                     message:
    //                         Object.keys(errorsAll).length > 0
    //                             ? "Validation Error!"
    //                             : "Something went wrong!",
    //                     color: "danger",
    //                 });
    //                 setErrors(errorsAll);
    //             }
    //             else if (error?.type === "GeneralError") {
    //                 const backendMessage = typeof error.message === "string"
    //                     ? error.message
    //                     : "An unexpected error occurred.";

    //                 openSnackbar({
    //                     message: backendMessage,
    //                     color: "danger",
    //                 });
    //             }

    //             logger.log(error)

    //         }

    //     }
    // }

    // const handleUpdate = async (id) => {
    //     const {
    //         allowanceName,
    //         allowanceType,
    //         allowanceValue,
    //         noWorkNoPay,
    //         isEsiWages,
    //         isEpfWages,
    //         status,
    //     } = allowance;
    //     const { error } = allowanceSchema.validate({
    //         allowanceName,
    //         allowanceType,
    //         allowanceValue,
    //         noWorkNoPay,
    //         isEsiWages,
    //         isEpfWages,
    //         status,
    //     }, {
    //         abortEarly: false
    //     });

    //     if (error && error?.details?.length > 0) {
    //         const validationErrors = error.details.reduce((acc, err) => {
    //             const pathname = err.path.join(".");
    //             acc[pathname] = err.message;
    //             return acc;
    //         }, {});
    //         setErrors(validationErrors);
    //     } else {
    //         setErrors({});
    //         try {
    //             const url = `/admin/allowance/${id}`;
    //             const payload = {
    //                 url: url,
    //                 method: 'PUT',
    //                 data: {
    //                     allowanceName,
    //                     allowanceType,
    //                     allowanceValue,
    //                     noWorkNoPay,
    //                     isEsiWages,
    //                     isEpfWages,
    //                     status,
    //                     slug: createSlug(allowanceName)
    //                 }
    //             }
    //             const response = await fetchData(payload);

    //             if (response.status === "success") {
    //                 setAllowance(ALLOWANCE_INITIAL_STATE);
    //                 openSnackbar({ message: "Allowance Update Successfully" });
    //                 allowanceLists()
    //             }

    //         } catch (error) {
    //             if (error?.type === "JoiValidationError") {
    //                 const errorsAll = {};
    //                 error?.errors?.reduce((acc, curr) => {
    //                     const { field, message } = curr;

    //                     errorsAll[field] = message;

    //                     return acc;
    //                 });
    //                 openSnackbar({
    //                     message:
    //                         Object.keys(errorsAll).length > 0
    //                             ? "Validation Error!"
    //                             : "Something went wrong!",
    //                     color: "danger",
    //                 });
    //                 setErrors(errorsAll);
    //             }
    //             else if (error?.type === "GeneralError") {
    //                 const backendMessage = typeof error.message === "string"
    //                     ? error.message
    //                     : "An unexpected error occurred.";

    //                 openSnackbar({
    //                     message: backendMessage,
    //                     color: "danger",
    //                 });
    //             }

    //             logger.log(error)

    //         }

    //     }
    // }

    //   function hanldeAddAnotherFn() {
    //     setaddAnother((prev) => !prev);
    //   }

    useEffect(() => {
        PtaxLists()
        fetchAllState()
    }, []);


    return {
        pTaxListinfo,
        allState
    };
};

export default usePTaxService;