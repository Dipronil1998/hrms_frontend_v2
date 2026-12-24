import React from "react";
import { TbPencil, TbPlaylistAdd } from "react-icons/tb";
import { useEmployeeContext } from "../../../context/employee-context";
import {
  Button,
  Col,
  Divider,
  FabButton,
  Flex,
  Gap,
  Typography,
} from "../../../ppui";
import { formatToDDMMYYYY, parseNumericValue, toCapitaliseAllString, toCapitaliseStringType1 } from "../../../utils/common";
import { OrganizationBx, OrganizationEmDetails } from "../../style";
import ProfileDialog from "./profile-dialog";

const EmployeeProfileView = ({
  EmployeedetailsModalOpen,
  PresentaddressModalClose,
  PresentaddressModalOpen,
  PermanentaddressModalClose,
  PermanentaddressModalOpen,
  PersonalInformationModalClose,
  PersonalInformationModalOpen,
  EmployeedetailsModalClose,
  Permanentaddress,
  PersonalInformation,
  Presentaddress,
  Employeedetails,
  getInputFieldProps,
  employeeProfileInput,
  handleClick,
  createFormUpdateLoading,
  setEmployeeProfileInput
}) => {
  const {
    departmentList,
    designationList,
    employeeInfo,
    branchList,
    stateList,
    shiftManagement
  } = useEmployeeContext() || {};

  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Employee Details
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={EmployeedetailsModalOpen}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Employment Type
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {/* {employeeInfo?.employment_type ? toCapitaliseStringType1(employeeInfo?.employment_type) : "N/A"} */}
            {employeeInfo?.employment_type ?
              employeeInfo?.employment_type === "full_time" ? "Parmanent" : employeeInfo?.employment_type === "part_time" ? "Part Time" :
                employeeInfo?.employment_type === "probationary" ? "Provision Period" : employeeInfo?.employment_type === "contractual" ? toCapitaliseStringType1(employeeInfo?.employment_type) : 'N/A' : "N/A"
            }
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Salary Type
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
          {employeeInfo?.salary_type ? toCapitaliseStringType1(employeeInfo?.salary_type) : "N/A"}
          </Typography>
        </OrganizationBx>


        {employeeInfo.employment_type === "probationary" &&



          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Provision Period
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.provision_period_days ? parseNumericValue(employeeInfo?.provision_period_days) : 'N/A'}

            </Typography>
          </OrganizationBx>
        }

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Joining Date
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.join_date ? formatToDDMMYYYY(new Date(employeeInfo?.join_date)) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Branch Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.branch_id ? toCapitaliseStringType1(branchList?.find(it => it?.id === employeeInfo?.branch_id)?.name) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Department
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.department_id ? toCapitaliseStringType1(departmentList?.find(it => it?.id === employeeInfo?.department_id)?.name) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Designation
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.designation_id ? toCapitaliseStringType1(designationList?.find(it => it?.id === employeeInfo?.designation_id)?.name) : "N/A"}
          </Typography>
        </OrganizationBx>
        {shiftManagement &&
          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Shifts Type
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.shift_type ? toCapitaliseStringType1(employeeInfo?.shift_type) : "N/A"}

            </Typography>
          </OrganizationBx>}
        {employeeInfo?.employment_type == "contractual" &&
          <>
            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Contract Start
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {employeeInfo?.contract_start ? formatToDDMMYYYY(new Date(employeeInfo?.contract_start)) : 'N/A'}


              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Contract End
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">

                {employeeInfo?.contract_end ? formatToDDMMYYYY(new Date(employeeInfo?.contract_end)) : 'N/A'}

              </Typography>
            </OrganizationBx>
          </>
        }
      </OrganizationEmDetails>

      <Divider gap={20} />

      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Personal Information
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={PersonalInformationModalOpen}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />
      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            DOB
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">

            {employeeInfo?.date_of_birth ? formatToDDMMYYYY(new Date(employeeInfo?.date_of_birth)) : 'N/A'}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Blood Group
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">


            {employeeInfo?.blood_group ? employeeInfo?.blood_group : "N/A"}
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Gender
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.gender ? toCapitaliseStringType1(employeeInfo?.gender) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Marital Status
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.marital_status ? toCapitaliseStringType1(employeeInfo?.marital_status) : "N/A"}

          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Personal Email
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.personal_email ? (employeeInfo?.personal_email) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Alternative Phone
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.alternative_phone ? toCapitaliseStringType1(employeeInfo?.alternative_phone) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Guardian Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.guardian_name ? toCapitaliseAllString(employeeInfo?.guardian_name) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Relation With Guardian
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.guardian_relationship ? toCapitaliseStringType1(employeeInfo?.guardian_relationship) : "N/A"}

          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>


      <Divider gap={20} />
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Permanent Address
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={PermanentaddressModalOpen}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />
      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Address
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.permanent_address ? toCapitaliseStringType1(employeeInfo?.permanent_address) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            City/District
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.permanent_city ? toCapitaliseStringType1(employeeInfo?.permanent_city) : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            State
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.present_state ? stateList?.find(it => it?.id === employeeInfo?.present_state)?.state_name : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Country
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            India
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Pin Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.permanent_pincode ? employeeInfo?.permanent_pincode : "N/A"}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Landmark
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.permanent_landmark ? toCapitaliseStringType1(employeeInfo?.permanent_landmark) : "N/A"}

          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>
      {/* {!employeeInfo?.is_same_permanent && <> */}
      {(employeeInfo?.present_address || employeeInfo?.present_city || employeeInfo?.present_state || employeeInfo?.present_pincode || employeeInfo?.present_landmark) && <>
        <Divider gap={20} />

        <Flex justifyContent="space-between" gap={"10"}>
          <Typography variant="h5" mb={"0"}>
            Present Address
          </Typography>

          <FabButton
            size="sm"
            icon={<TbPencil />}
            onClick={PresentaddressModalOpen}
            variant="filled"
            shape="box"
          />
        </Flex>


        <Gap height={30} />

        <OrganizationEmDetails>
          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Address
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.present_address ? toCapitaliseStringType1(employeeInfo?.present_address) : "N/A"}

            </Typography>
          </OrganizationBx>

          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              City/District
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.present_city ? toCapitaliseStringType1(employeeInfo?.present_city) : "N/A"}

            </Typography>
          </OrganizationBx>

          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              State
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.present_state ? stateList?.find(it => it?.id === employeeInfo?.present_state)?.state_name : "N/A"}

            </Typography>
          </OrganizationBx>

          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Country
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              India
            </Typography>
          </OrganizationBx>

          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Pin Code
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.present_pincode ? employeeInfo?.present_pincode : "N/A"}

            </Typography>
          </OrganizationBx>

          <OrganizationBx>
            <Typography variant="body2" mb={"0"}>
              Landmark
            </Typography>
            <Typography variant="body1" mb={"0"} color="primary">
              {employeeInfo?.present_landmark ? toCapitaliseStringType1(employeeInfo?.present_landmark) : "N/A"}

            </Typography>
          </OrganizationBx>
        </OrganizationEmDetails>

        <Gap height={50} />
      </>}
      {!(employeeInfo?.present_address || employeeInfo?.present_city || employeeInfo?.present_state || employeeInfo?.present_pincode || employeeInfo?.present_landmark) &&
        <Col sm={12} md={6} lg={4} xxl={3}>
          <Button
            onClick={() => PresentaddressModalOpen()}
            fullWidth
            icon={<TbPlaylistAdd />}
            color="primary"
          >
            Add Present Address
          </Button>
        </Col>
      }
      <ProfileDialog
        createFormUpdateLoading={createFormUpdateLoading}
        employeeProfileInput={employeeProfileInput}
        getInputFieldProps={getInputFieldProps}
        Presentaddress={Presentaddress}
        PresentaddressModalClose={PresentaddressModalClose}
        PermanentaddressModalClose={PermanentaddressModalClose}
        Permanentaddress={Permanentaddress}
        PersonalInformationModalClose={PersonalInformationModalClose}
        PersonalInformation={PersonalInformation}
        EmployeedetailsModalClose={EmployeedetailsModalClose}
        Employeedetails={Employeedetails}
        handleClick={handleClick}
        setEmployeeProfileInput={setEmployeeProfileInput}
      />
    </>
  );
};

export default EmployeeProfileView;
