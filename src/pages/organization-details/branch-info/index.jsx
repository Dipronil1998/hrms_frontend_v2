/* eslint-disable no-unused-vars */
import React from "react";
import GlobalTable from "../../../components/global-table";
import {
    Box,
    Button,
    Col,
    Dialog,
    Flex,
    Gap,
    InputField,
    Row,
    SelectField,
    Typography,
} from "../../../ppui";

import useBranchInfoService from "./use-branchinfo-service";
import { headers, rows } from "../../organization/organization.data";

const OrgBranchInfo = () => {
    const [open, setOpen] = React.useState(false);
    const handleClickOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const {data}=useBranchInfoService()
    return (
        <>
            <Flex justifyContent="space-between" gap={"10"}>
                <Typography variant="h5" mb={"0"}>
                    Branch List
                </Typography>

                <Button
                    color="primary"
                    size="sm"
                    variant="outlined"
                    onClick={handleClickOpen}
                >
                    Add New
                </Button>
            </Flex>

            <Gap height={30} />

            <GlobalTable
                headers={headers}
                rows={rows}
                TableActionShow={false}
                avatar={false}
                stickyHeader="true"
            />

            <Gap height={50} />

            {/* Modal */}
            <Dialog
                title="Create New Branch"
                closeButton={true}
                fullWidth
                maxWidth="sm"
                open={open}
                onClose={handleClose}
                onSubmit={() => alert("Submitted")}
                separator
            >
                <Row rowGap>
                    <Col sm={6}>
                        <Box>
                            <InputField
                                fullWidth
                                label="Branch Name"
                                placeholder="Type Here..."
                                type="text"
                                required
                            />
                        </Box>
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Branch Contact"
                            placeholder="Type Here..."
                            type="tel"
                            required
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Branch Email"
                            placeholder="Type Here..."
                            type="email"
                            required
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Contact Person"
                            placeholder="Type Here..."
                            type="text"
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Date Of Establishes"
                            placeholder="Type Here..."
                            type="date"
                            valueSinc={"true"}
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Address"
                            placeholder="Type Here..."
                            type="text"
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Locality"
                            placeholder="Type Here..."
                            type="text"
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="City/District"
                            placeholder="Type Here..."
                            type="text"
                        />
                    </Col>

                    <Col sm={6}>
                        <SelectField
                            fullWidth
                            label="State"
                            name="state"
                            options={[
                                { id: "option1", name: "West Bengal" },
                                { id: "option2", name: "Delhi" },
                            ]}
                            placeholder="Select Here..."
                        />
                    </Col>

                    <Col sm={6}>
                        <SelectField
                            fullWidth
                            label="Country"
                            name="state"
                            options={[
                                { id: "option1", name: "India" },
                                { id: "option2", name: "Bangladesh" },
                            ]}
                            placeholder="Select Here..."
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Pincode"
                            placeholder="Type Here..."
                            type="tel"
                        />
                    </Col>

                    <Col sm={6}>
                        <InputField
                            fullWidth
                            label="Landmark"
                            placeholder="Type Here..."
                            type="text"
                        />
                    </Col>
                </Row>
            </Dialog>
            {/* Modal */}
        </>
    );
};

export default OrgBranchInfo;
