import React from 'react'
import { TbMail, TbPencil, TbPhone } from 'react-icons/tb'
import { Avatar, Button, Col, FabButton, Flex, Gap, InputField, Row, Typography } from '../../../ppui'
import { Icon } from '../../../ppui/icon'
import { shortFormName } from '../../../utils/common'
import { logger } from '../../../utils/logger'
import useCommonfn from '../../../utils/useCommonfn'
import { CardViewBox, CardViewBoxBorder } from '../../style'
import { OWNERSHIP_FORM_FIELDS } from './ownership-constant'


const OwnershipList = ({ resource, handleClickOpen, getInputFieldPropsFn, handleSubmitFn }) => {
  const {navigateToDashBoard}=useCommonfn()
  if (!resource) {
    throw new Promise(() => { })
  }
  const bankRes = resource.read();


  return (

    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"} >
          Ownership Information
        </Typography>

        {bankRes?.data?.data?.
          ownerships?.length > 0 && <Button
            color="primary"
            size="sm"
            variant="outlined"
            onClick={handleClickOpen}
          >
            Add New
          </Button>}
      </Flex>
      {
        bankRes?.data?.data?.
          ownerships?.length > 0 ? <>


          <Gap height={30} />
          <Row rowGap mb={20}>
          {bankRes?.data?.data?.ownerships?.map((item, index) => (
            <Col sm={12} md={6} lg={6} xl={6} xxl={6} key={index}>
              <CardViewBox >
                <Row alignItem="center" mb={15}>
                  <Col sm={12} md={"auto"}>
                    <Avatar initials={shortFormName(item?.name || "N/A")} color={"primary"} />
                  </Col>

                  <Col sm={12} md={6} lg={6} xxl={4}>
                    <Typography variant="body1" strong mb={"0"} color="primary" wordBreak>
                      {item?.name ?? "N/A"}
                    </Typography>
                    <Typography
                      variant="body2"
                      mb={"0"}
                      color="dark"
                      Colorvariant="light"
                    >
                      {item?.designation ?? "N/A"}
                    </Typography>
                  </Col>
                  <Col sm={"auto"} ml={"auto"}>
                    <FabButton
                      icon={<TbPencil />}
                      shape="rounded"
                      size="sm"
                      variant="filled"
                      onClick={() => {
                        logger.log(item, "helllo")
                        handleClickOpen(null, item)
                      }}
                    // setData={(data) => {
                    //   handleClickOpen(null, data)
                    // }}
                    />
                  </Col>
                </Row>
                <CardViewBoxBorder />
                <Flex alignItem="center" gap={"5"}>
                  <Icon size={"sm"}>
                    <TbPhone />
                  </Icon>
                  <Typography variant="body2" mb={"0"}>
                    {item?.phone || "N/A"}
                  </Typography>
                </Flex>

                <Flex alignItem="center" gap={"5"}>
                  <Icon size={"sm"}>
                    <TbMail />
                  </Icon>

                  <Typography variant="body2" mb={"0"}>
                    {item?.email || "N/A"}
                  </Typography>
                </Flex>

                <CardViewBoxBorder />
                <Row mb={10}>
                  <Col sm={"auto"}>
                    <Typography variant="body2" mb={"0"}>
                      PAN No: {item?.pan || "N/A"}
                    </Typography>
                  </Col>
                  <Col sm={"auto"}>
                    <Typography variant="body2" mb={"0"}>
                      ID No: {item?.identity_no || "N/A"}
                    </Typography>
                  </Col>
                </Row>
              </CardViewBox>
            </Col>
          ))}
          </Row>

        </> : <>
          <Flex justifyContent="space-between" gap={"10"} mb={18}>


          </Flex>

          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.name.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.phone.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.email.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.designation.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.identity_no.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(OWNERSHIP_FORM_FIELDS.pan.name)}
              />
            </Col>




          </Row>

          <Gap height={100} />
          <Flex justifyContent="flex-end" gap={"10"}>
            <Button onClick={navigateToDashBoard} variant="outlined">
              Cancel
            </Button>

            <Button color="primary" onClick={handleSubmitFn} variant="contained">
              Submit
            </Button>
          </Flex> </>
      }


    </>

  )
}

export default OwnershipList