import React, { useState } from "react";
// import { Flex, Typography } from "../../../ppui";
import { TbAlertTriangle, TbPencil, TbPlus, TbTrash } from "react-icons/tb";
import { AllowanceBox } from "../../../../pages/style";
import {
    Box,
    Button,
    Col,
    Dialog,
    Divider,
    FabButton,
    Flex,
    Icon,
    InputField,
    Row,
    SelectField,
    Typography
} from "../../../../ppui";
import usePTaxService from "./p-tax-service";


const AdminPTax = ({openSnackbar}) => {
  const {pTaxListinfo, allState}  = usePTaxService({openSnackbar})
  const [ptaxEdit, setptax] = useState(false);
  const ptaxModalOpen = () => setptax(true);
  const ptaxModalClose = () => setptax(false);

  const [slabs, setSlabs] = useState([
    { id: 1, min: "", max: "", amount: "" },
  ]);

  const handleAddSlab = () => {
    const newSlab = { id: slabs.length + 1, min: "", max: "", amount: "" };
    setSlabs([...slabs, newSlab]);
  };

  const handleRemoveSlab = (id) => {
    if (slabs.length > 1) {
      setSlabs(slabs.filter((slab) => slab.id !== id));
    }
  };

  const handleSlabChange = (id, field, value) => {
    setSlabs(
      slabs.map((slab) =>
        slab.id === id ? { ...slab, [field]: value } : slab
      )
    );
  };

  return (
    <>
      <Flex justifyContent="space-between" mb={18} gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          P-Tax
        </Typography>
        <Button onClick={ptaxModalOpen} variant="outlined" size="sm">
          Create New
        </Button>
      </Flex>

      {pTaxListinfo?.length === 0 ? (
        <AllowanceBox mb={20}>
          <Icon color={"danger"} size={"lg"}>
            <TbAlertTriangle />
          </Icon>
          <Typography
            variant="body1"
            display="flex"
            gap={10}
            alignItem="center"
            mb={"0"}
            p={15}
          >
            No predefined P-Tax data available.
          </Typography>
        </AllowanceBox>
      ) : (
        <Flex gap={20} direction={"column"}>
          {pTaxListinfo.map((data, index) => (
            <AllowanceBox key={index}>
              <Row alignItems="center">
                <Col xs={11}>
                  <Flex alignItems="center" gap={{ md: 20, lg: 40, xxl: 60 }}>
                    <Box>
                      <Box className="label">State</Box>
                      <Box className="value">{data?.indian_states?.state_name}</Box>
                    </Box>

                    <Box>
                      <Box className="label">Year</Box>
                      <Box className="value">{data?.year}</Box>
                    </Box>
                  </Flex>
                </Col>

                <Col xs={1}>
                  <Box>
                    <FabButton
                      size="sm"
                      icon={<TbPencil />}
                      onClick={() => ptaxModalOpen(data)} // Pass current data to modal
                      variant="filled"
                      shape="box"
                    />
                  </Box>
                </Col>
              </Row>
            </AllowanceBox>
          ))}
        </Flex>
      )}

      {/* P-Tax */}

      <Dialog
      title="P-Tax"
      closeButton={true}
      fullWidth
      maxWidth="md"
      open={ptaxEdit}
      onClose={ptaxModalClose}
      separator
      bodyScroll={true}
    >
      <Row rowGap={20}>
        <Col sm={12} md={6}>
          <SelectField
            fullWidth
            required
            label="State"
            options={allState}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6}>
          <SelectField
            fullWidth
            required
            label="Financial Year"
            options={[
              { id: "2023-2024", name: "2023-2024" },
              { id: "2024-2025", name: "2024-2025" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
      </Row>

      <Divider gap={20} />

      {slabs.map((slab, index) => (
        <div key={slab.id}>
          <Typography variant="h5" mb={"20"}>
            Professional Tax Slab {index + 1}
          </Typography>
          <Row rowGap={20}>
            <Col sm={12} lg={3}>
              <InputField
                required
                fullWidth
                label="Minimum Value"
                type="number"
                placeholder="Type Here"
                value={slab.min}
                onChange={(e) => handleSlabChange(slab.id, "min", e.target.value)}
              />
            </Col>

            <Col sm={12} lg={3}>
              <InputField
                required
                fullWidth
                label="Maximum Value"
                type="number"
                placeholder="Type Here"
                value={slab.max}
                onChange={(e) => handleSlabChange(slab.id, "max", e.target.value)}
              />
            </Col>

            <Col sm={12} lg={3}>
              <InputField
                required
                fullWidth
                label="Amount"
                type="number"
                placeholder="Type Here"
                value={slab.amount}
                onChange={(e) =>
                  handleSlabChange(slab.id, "amount", e.target.value)
                }
              />
            </Col>

            <Col sm={"auto"} ml={"auto"}>
              <Flex gap={10}>
                {slabs.length > 1 && (
                  <FabButton
                    color="primary"
                    icon={<TbTrash />}
                    shape="box"
                    variant="outlined"
                    onClick={() => handleRemoveSlab(slab.id)}
                  />
                )}
              </Flex>
            </Col>
          </Row>

          <Divider gap={20} />
        </div>
      ))}

      <Flex justifyContent="flex-end" mt={20}>
        <FabButton
          color="primary"
          icon={<TbPlus />}
          shape="box"
          onClick={handleAddSlab}
        />
      </Flex>
    </Dialog>

      {/* P-Tax */}
    </>
  );
};

export default AdminPTax;
