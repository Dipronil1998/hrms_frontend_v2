/* eslint-disable no-unused-vars */
import React from 'react'
import { TbPencil } from 'react-icons/tb'
import { useToast } from '../../../context/toast-context'
import { Button, Col, Dialog, FabButton, Flex, Gap, InputField, Row, Typography } from '../../../ppui'
import { formatToDDMMYYYY } from '../../../utils/common'
import { ContentHeading, OrganizationBx, OrganizationEmDetails } from '../../style'
import { EXIT_FORMALITY_FIELDS } from './exit-formality-constant'

const ExitFormalityView = ({
    getInputFieldPropsFn,
    handleSubmit,
    createFormUpdateLoading,
    exitFormalityInput,
    setExitFormalityInput,
    resource,
    exitFormalityModal,
    exitFormalityModalOpen,
    exitFormalityModalClose,
    handleClickOpen,
    imployeeInfoFromDB
}) => {
    const getMinSettlementDate = () => {
        if (!exitFormalityInput.exit_date) return '';
        return new Date(exitFormalityInput.exit_date).toISOString().split('T')[0];
    };

    const today = imployeeInfoFromDB?.join_date ? new Date(imployeeInfoFromDB?.join_date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
    const todayDate = new Date().toISOString().split('T')[0];

    const { showToastMessage } = useToast();
    if (!resource) {
        throw new Promise(() => { })
    }
    const ExitFormalityRes = resource.read();
    const exitFormalityInfo = ExitFormalityRes?.data?.data
    return (
        <>
            {exitFormalityInfo?.exit_formality_id ?
                <>
                    <Flex justifyContent="space-between" gap={"10"}>
                        <Typography variant="h5" mb={"0"}>
                            Exit Formalities
                        </Typography>

                        <Flex alignItem="center" gap="10" >
                            <FabButton
                                size="sm"
                                icon={<TbPencil />}
                                variant="filled"
                                onClick={() => handleClickOpen()}
                                shape="box"
                            />
                        </Flex>
                    </Flex>
                    <Gap height={30} />
                    <OrganizationEmDetails>
                        <OrganizationBx>
                            <Typography variant="body2" mb={"0"}>
                                Exit Date
                            </Typography>
                            <Typography variant="body1" mb={"0"} color="primary">
                                {exitFormalityInfo?.exit_date ? formatToDDMMYYYY(new Date(exitFormalityInfo?.exit_date)) : "N/A"}
                            </Typography>
                        </OrganizationBx>

                        <OrganizationBx>
                            <Typography variant="body2" mb={"0"}>
                                Settlement Date
                            </Typography>
                            <Typography variant="body1" mb={"0"} color="primary">
                                {exitFormalityInfo?.settlement_date ? formatToDDMMYYYY(new Date(exitFormalityInfo?.settlement_date)) : "N/A"}
                            </Typography>
                        </OrganizationBx>

                        <OrganizationBx>
                            <Typography variant="body2" mb={"0"}>
                                Exit Reason
                            </Typography>
                            <Typography variant="body1" mb={"0"} color="primary">
                                {exitFormalityInfo?.reason_for_exit ? exitFormalityInfo?.reason_for_exit : "N/A"}
                            </Typography>
                        </OrganizationBx>
                    </OrganizationEmDetails>
                </>
                :
                <>
                    <ContentHeading mb={20}>
                        <Typography variant="h5" mb="0">
                            Exit Formalities
                        </Typography>
                    </ContentHeading>
                    <Row mb={20} alignItem={"center"}>
                        <Col sm={12} md={4}>
                            <InputField
                                {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.exit_date.name)}
                                valueSinc
                                onKeyDown={e => e.preventDefault()}
                                min={today}
                            />
                        </Col>
                        <Col sm={12} md={4}>
                            <InputField
                                {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.reason_for_exit.name)}
                            />
                        </Col>

                        <Col sm={12} md={4}>
                            <InputField
                                {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.settlement_date.name)}
                                valueSinc
                                onKeyDown={e => e.preventDefault()}
                                // min={new Date(exitFormalityInput.exit_date)}
                                // min={getMinSettlementDate()}
                                min={today}
                            />
                        </Col>
                    </Row>
                    <Gap height={100} />
                    <Flex justifyContent="flex-end" gap={"10"}>
                        <Button color="primary" variant="outlined">
                            Cancel
                        </Button>

                        <Button color="primary" variant="contained" onClick={handleSubmit}>
                            Submit
                        </Button>
                    </Flex>
                </>
            }
            <Dialog
                title="Employee Details"
                closeButton={true}
                fullWidth
                maxWidth="md"
                open={exitFormalityModal}
                onClose={exitFormalityModalClose}
                onSubmit={handleSubmit}
                btnLoading={createFormUpdateLoading}
                // buttonName={employeeProfileInput?.employee_id?"Update":"Submit"}
                buttonName={"Update"}
            >
                <Row mb={20} alignItem={"center"}>
                    <Col sm={12} md={4}>
                        <InputField
                            {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.exit_date.name)}
                            valueSinc
                            onKeyDown={e => e.preventDefault()}
                            min={today}
                        />
                    </Col>

                    <Col sm={12} md={4}>
                        <InputField
                            {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.reason_for_exit.name)}
                        />
                    </Col>

                    <Col sm={12} md={4}>
                        <InputField
                            {...getInputFieldPropsFn(EXIT_FORMALITY_FIELDS.settlement_date.name)}
                            valueSinc
                            onKeyDown={e => e.preventDefault()}
                            min={getMinSettlementDate()}
                        />
                    </Col>
                </Row>
            </Dialog>
        </>

    )
}

export default ExitFormalityView