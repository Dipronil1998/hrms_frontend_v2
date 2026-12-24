import React from "react";
import { TbPencil } from "react-icons/tb";
import {
  Col,
  Dialog,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Switchbox,
  Typography,
} from "../../../ppui";
import { formatToDDMMYYYY, removeUnderScrSpCharSpaceBet, sliceText } from "../../../utils/common";
import {safeString } from "../../../utils/logger";
import { OrganizationBx, OrganizationEmDetails } from "../../style";
import { getTodayDate } from "./graturity-utils";

const StatutoryGratuityActView = ({
  handleOpenStatutoryPtaxModal,
  handleCloseStatutoryPtaxModal,
  setOpenPtaxModal,
  gratuityInfo,
  handleSubmit,
  errors,
  handleChange,
  selectValue,
  isGratuityEnabled,
  gratuityInfoData,
  statutoryGratuityCreateUpdateloading,
  handleToggleGratuity,
}) => {

  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography mb={"0"} variant="h5">
          Gratuity ACT Details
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
      {gratuityInfoData?.gratuity_act_no ? <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Gratuity Act No
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {gratuityInfoData?.gratuity_act_no}
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Gratuity Type
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {gratuityInfoData?.gratuity_type === 1 ? "Gratuity Run By Under Labour ACT" : "Gratuity Run By Any Insurance Company"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Gratuity ACT Coverage Date
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {formatToDDMMYYYY(new Date(gratuityInfoData?.coverage_date))}
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails> :
        <>
          <Typography color="primary">
            Gratuity Act is Disabled
          </Typography>
        </>
      }


      {/* Statutory-EPF-Modal */}
      <Dialog
        title="Gratuity ACT"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={setOpenPtaxModal}
        onClose={handleCloseStatutoryPtaxModal}
        onSubmit={handleSubmit}
        separator
        loading={statutoryGratuityCreateUpdateloading}
      >

        <Row rowGap>
          <Col sm={6}>
            <InputField
              fullWidth
              name="gratuity_act_no"
              label="Gratuity Act No"
              placeholder="Type Here..."
              type="tel"
              required={true}
              value={gratuityInfo.gratuity_act_no}
              valueSinc={!!gratuityInfo.gratuity_act_no}
              // valueSinc
              onChange={(e) => handleChange(e.target.value, "gratuity_act_no", {
                formateFn: (val) => {
                  return sliceText(removeUnderScrSpCharSpaceBet(safeString(val)), 150)
                }
              })}
              error={errors.gratuity_act_no}
              helperText={errors.gratuity_act_no}
              disabled={isGratuityEnabled ? false : true}
            />
          </Col>
          <Col sm={6}>
            <SelectField
              fullWidth
              label="Gratuity Type"
              name="gratuity_type"
              // options={[
              //     { id: "Gratuity", name: "Gratuity Run By Under Labour ACT." },
              //     { id: "10%", name: "Gratuity Run By Any Insurance Company" },
              // ]}
              options={[
                { id: 1, name: "Gratuity Run By Under Labour ACT." },
                { id: 2, name: "Gratuity Run By Any Insurance Company" },
              ]}
              placeholder="Select Here..."
              required={true}
              value={
                selectValue
              }
              defaultValue={gratuityInfo.gratuity_type}
              onChange={(val) => handleChange(val, 'gratuity_type')}
              error={errors.gratuity_type}
              helperText={errors.gratuity_type}
              disabled={!isGratuityEnabled}
            />

          </Col>

          <Col sm={6}>
            <InputField
              type="date"
              fullWidth
              name="coverage_date"
              label="Gratuity ACT Coverage Date"
              placeholder="Type Here..."
              valueSinc
              required={true}
              value={gratuityInfo.coverage_date}
              onChange={(e) => handleChange(e.target.value, "coverage_date")}
              error={errors.coverage_date}
              helperText={errors.coverage_date}
              max={getTodayDate()}
              disabled={isGratuityEnabled ? false : true}
              readonly={true}
              onKeyDown={(e) => { e.preventDefault() }}
            />
          </Col>
          <Switchbox
            label={isGratuityEnabled ? 'Disable Gratuity ACT' : 'Enable Gratuity ACT'}
            color="Primary"
            size="lg"
            lableFirst
            checked={isGratuityEnabled}
            onChange={handleToggleGratuity}
          />
        </Row>

      </Dialog>
      {/* Statutory-EPF-Modal */}
    </>
  );
};

export default StatutoryGratuityActView;
