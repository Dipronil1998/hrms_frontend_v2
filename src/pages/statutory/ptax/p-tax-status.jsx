import React from "react";
import {
  Box,
  Col,
  Dialog,
  Divider,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Switchbox,
  Typography,
} from "../../../ppui";
import { TbPencil } from "react-icons/tb";
import {
  CustomTable,
  CustomTableBody,
  CustomTableHeader,
  OrganizationBx,
  OrganizationEmDetails,
  Td,
  Th,
  Tr,
} from "../../style";
import { TAX_INPUT_FIELDS } from "./ptax-constant";



const StatutoryPtaxStatusView = ({pTaxViewData,getInputFieldPropsFn,stateList,pTaxListInfo,handleDisableAllPTaxFn,esiInputs,createUpdateLoading,handleSubmitFn,   setOpenPtaxModal,
  handleOpenStatutoryPtaxModal,
  handleCloseStatutoryPtaxModal,pTaxInfo}) => {
  


 
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography mb={"0"} variant="h5">
          P-Tax Status
        </Typography>

        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={handleOpenStatutoryPtaxModal}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            P-Tax (EC) Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
          {pTaxViewData?.ptax_ec_code}
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            P-Tax (RC) Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
          {pTaxViewData?.ptax_rc_code}

          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            State
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
          {stateList?.filter((ele)=>ele?.id===pTaxViewData?.state)?.[0]?.name}
          
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Financial Year
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
  
          {
            pTaxListInfo?.ptaxYearList?.filter((ele)=>ele?.id===pTaxViewData?.financial_year)?.[0]?.name}

          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>


      {( pTaxViewData.status) && <>
    <Divider gap={20} />
    <Typography variant="h5">Professional Tax Slab</Typography>
    <Row>
      <Col sm={12} md={10}>
        <CustomTable>
          <CustomTableHeader>
            <Tr>
              <Th>
                <Typography variant="body1" mb={"0"}>
                  MONTHLY GROSS SALARY (₹)
                </Typography>
              </Th>

              <Th>
                <Typography variant="body1" mb={"0"}>
                  MONTHLY TAX AMOUNT (₹)
                </Typography>
              </Th>
            </Tr>
          </CustomTableHeader>

          <CustomTableBody>

            {
              pTaxInfo?.tax_cal
?.map(it=>(
                <Tr key={it?.salary}>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                  {it?.min_salary} - {it?.max_salary||"Above"}
                  </Typography>
                </Td>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                   { it?.tax_amount}
                  </Typography>
                </Td>
              </Tr>
              ))
            }
        

          

         
          </CustomTableBody>
        </CustomTable>
      </Col>
    </Row>

    </>}

  
      <Dialog
        title="P-Tax Status"
        closeButton={true}
        fullWidth
        maxWidth="xs"
        buttonName={"Update"}
        open={setOpenPtaxModal}
        onClose={handleCloseStatutoryPtaxModal}
        onSubmit={handleSubmitFn}
        separator

        loading={createUpdateLoading} 
        footer={
          <>
          <Box mr="auto">
          <Switchbox
            color="Primary"
            size="lg"
            label={`${!esiInputs.status ? "Enable" : "Disable"}  P-Tax `} 
            checked={esiInputs.status} onChange={handleDisableAllPTaxFn} 
          />
          </Box>
          </>
        }
      >

<Flex gap={20} direction={"column"}>
        <InputField
          {...getInputFieldPropsFn(TAX_INPUT_FIELDS.ptax_ec_code.name)}
          disabled={!esiInputs?.status}

        />
      
        <InputField
          {...getInputFieldPropsFn(TAX_INPUT_FIELDS.ptax_rc_code.name)}
          disabled={!esiInputs?.status}
        />
      
        <SelectField
          {...getInputFieldPropsFn(TAX_INPUT_FIELDS.state.name)}
          options={stateList}
          disabled={!esiInputs?.status}

        />
      
        <SelectField
          {...getInputFieldPropsFn(TAX_INPUT_FIELDS.financial_year.name)}
          options={pTaxListInfo.ptaxYearList||[]}
          disabled={!esiInputs?.status}

        />
   

        </Flex>
        
      </Dialog>
     
    </>
  );
};

export default StatutoryPtaxStatusView;
