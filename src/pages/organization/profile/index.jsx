import { RiAddFill, RiDeleteBinLine } from "react-icons/ri";
import {
  TbCamera,
  TbCirclePlus,
  TbEditCircle,
  TbPencil,
  TbUserEdit,
} from "react-icons/tb";
import Logo from "../../../assets/svgs/logo";
import { useAuthContext } from "../../../context/authContext";
import {
  Button,
  Col,
  Dialog,
  Divider,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Typography,
} from "../../../ppui";
import { SelectFieldMulti } from "../../../ppui/select-field-multi";
import { Snackbar } from "../../../ppui/snackbar";
import {
  formatToDDMMYYYY,
  getDateProperFormatForInput,
} from "../../../utils/common";
import { safeString } from "../../../utils/logger";
import useCommonfn from "../../../utils/useCommonfn";
import {
  OrganizationBx,
  OrganizationEmDetails,
  PhotoIcon,
  PhotoUpload,
  RegisterBx,
  RegisterLogo,
} from "../../style";
import { ORGANIZATION_FORM_FIELDS } from "./profile-contants";
import useOrganisationService from "./use-profile-service";
import { useNavigate } from "react-router-dom";

function OrganisationProfile() {
  const navigate = useNavigate();
  const { navigateToDashBoard } = useCommonfn();
  const { orgDetails: fromGblobalorgDetails } = useAuthContext();
  const {
    orgProfile,
    handleClick,
    orgAcName,
    handleChange,
    handleAddRow,
    handleDeleteRow,
    fileInputRef,
    setPreviewURL,
    setSelectedFile,
    previewURL,
    stateList,
    setOrgProfile,
    createUpdateLoading,
    getInputFieldProps,
    snackbarVisible,
    snackbarMessage,
    closeSnackbar,
    snackColor,
    getProfileLoading,
    openSnackbar,
    setErrors,
    handleOpenOrgDetailsModal,
    handleCloseOrgDetailsModal,
    handleOpenOrgActNameModal,
    handleCloseOrgActNameModal,
    handleOpenOrgAddressModal,
    handleCloseOrgAddressModal,
    orgDetailsModal,
    orgActNameModal,
    orgAddressModal,
    getStateName,
    getOrganizationIndustryType,
    getOrganizationCategoryName,
  } = useOrganisationService();
  if (getProfileLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {!fromGblobalorgDetails?.org_name ? (
        <>
          <Gap height={10} />
          <Row>
            <Col sm={12} md={"auto"}>
              <PhotoUpload
                onClick={() => {
                  if (fileInputRef.current) {
                    fileInputRef.current.click();
                  }
                }}
              >
                {!previewURL && <TbUserEdit />}
                <input
                  type="file"
                  id="image"
                  name="image"
                  onChange={(event) => {
                    const file = event.target.files[0];
                    if (file) {
                      const maxSizeInBytes = 2 * 1024 * 1024;
                      if (file.size > maxSizeInBytes) {
                        openSnackbar({
                          message: "File size should not exceed 2 MB.",
                          color: "danger",
                        });

                        return;
                      }
                      const allowedTypes = ["image/jpeg", "image/jpg"];

                      if (!allowedTypes.includes(file.type)) {
                        openSnackbar({
                          message: "Only JPG files are allowed.",
                          color: "danger",
                        });
                        return;
                      }

                      setSelectedFile(file);
                      setPreviewURL(URL.createObjectURL(file));

                      setOrgProfile((prevUser) => ({
                        ...prevUser,
                        logo: file,
                      }));
                    }
                  }}
                  ref={fileInputRef}
                  accept=".jpg, image/jpeg"
                  hidden
                />
                {previewURL && <img src={previewURL} alt="" />}
                <PhotoIcon>
                  <FabButton
                    size="xs"
                    variant="contained"
                    color="primary"
                    icon={previewURL ? <TbEditCircle /> : <TbCamera />}
                  />
                </PhotoIcon>
              </PhotoUpload>
            </Col>
            <Col col-xs={"auto"}>
              <Row rowGap>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    {...getInputFieldProps(
                      ORGANIZATION_FORM_FIELDS.org_name.name
                    )}
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    {...getInputFieldProps(
                      ORGANIZATION_FORM_FIELDS.domain_name.name
                    )}
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.phone.name)}
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    {...getInputFieldProps(
                      ORGANIZATION_FORM_FIELDS.landline.name
                    )}
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.email.name)}
                  />
                </Col>
              </Row>
            </Col>
          </Row>
          <Gap height={30} />
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                {...getInputFieldProps(
                  ORGANIZATION_FORM_FIELDS.registration_type.name
                )}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                {...getInputFieldProps(
                  ORGANIZATION_FORM_FIELDS.industry_type.name
                )}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.pan.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.tan_no.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(
                  ORGANIZATION_FORM_FIELDS.date_of_org.name
                )}
                valueSinc
                onKeyDown={(e) => e.preventDefault()}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectFieldMulti
                {...getInputFieldProps(
                  ORGANIZATION_FORM_FIELDS.payment_type.name
                )}
              />
            </Col>
            {/* {safeString(orgProfile.payment_type).toLowerCase() === "wages" && <Col sm={12} md={6} lg={4} xxl={3} >
            <SelectField    {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.wages_type.name)}
            />
          </Col>
          } */}

            {orgProfile.payment_type.includes("wages") && (
              <Col sm={12} md={6} lg={4} xxl={3}>
                <SelectField
                  {...getInputFieldProps(
                    ORGANIZATION_FORM_FIELDS.wages_type.name
                  )}
                />
              </Col>
            )}

            {/* {safeString(orgProfile.payment_type).toLowerCase() === "wages" && safeString(orgProfile.wages_type).toLowerCase() === 'fixed_date' && <Col sm={6}>
            <InputField    {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.wages_days.name)}
            />
          </Col>
          } */}
            {orgProfile.payment_type.includes("wages") &&
              safeString(orgProfile.wages_type).toLowerCase() ===
                "fixed_date" && (
                <Col sm={12} md={6} lg={4} xxl={3}>
                  <InputField
                    {...getInputFieldProps(
                      ORGANIZATION_FORM_FIELDS.wages_days.name
                    )}
                  />
                </Col>
              )}
          </Row>

          <Divider gap={20} />
          <Typography variant="h5">Address</Typography>
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.address.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.city.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.state.name)}
                options={stateList || []}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.country.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.pincode.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.locality.name)}
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.landmark.name)}
              />
            </Col>
          </Row>

          <Divider gap={20} />
          <Typography variant="h5">Organisation Act</Typography>
          <Flex direction="column" gap={20}>
            {orgAcName?.map((item, index) => (
              <Row rowGap key={index}>
                <Col lg={8} xxl={6}>
                  <Row>
                    <Col sm={12} md={6}>
                      <InputField
                        fullWidth
                        label="Act Name"
                        placeholder="Type Here..."
                        type="text"
                        value={item.actName}
                        onChange={(e) =>
                          handleChange(index, "actName", e.target.value)
                        }
                        valueSinc={!!item.actName}
                      />
                    </Col>
                    <Col sm={12} md={6}>
                      <InputField
                        fullWidth
                        label="Reg No."
                        placeholder="Type Here..."
                        type="text"
                        value={item.regNo}
                        onChange={(e) =>
                          handleChange(index, "regNo", e.target.value)
                        }
                        valueSinc={!!item.regNo}
                      />
                    </Col>
                  </Row>
                </Col>
                <Col sm={"auto"}>
                  <Flex gap={10}>
                    {index === orgAcName.length - 1 && (
                      <FabButton
                        color="primary"
                        icon={<RiAddFill />}
                        onClick={handleAddRow}
                        shape="box"
                        variant="outlined"
                      />
                    )}

                    <FabButton
                      color="primary"
                      icon={<RiDeleteBinLine />}
                      onClick={() => handleDeleteRow(index)}
                      disabled={orgAcName.length === 1 && true}
                      shape="box"
                      variant="outlined"
                    />
                  </Flex>
                </Col>
              </Row>
            ))}
          </Flex>

          <Gap height={20} />
          <Flex justifyContent="flex-end" gap={"10"}>
            <Button onClick={navigateToDashBoard} variant="outlined">
              Cancel
            </Button>
            <Button
              color="primary"
              type="button"
              onClick={handleClick}
              variant="contained"
              loading={createUpdateLoading}
            >
              Save
            </Button>
          </Flex>
        </>
      ) : (
        <>
          {fromGblobalorgDetails?.status === "approved" ? (
            <>
              <Flex justifyContent="space-between" gap={"10"}>
                <Typography variant="h5" mb={"0"}>
                  Organization Details
                </Typography>

                <FabButton
                  size="sm"
                  icon={<TbPencil />}
                  onClick={() => handleOpenOrgDetailsModal(setErrors)}
                  variant="filled"
                  shape="box"
                />
              </Flex>
              <Gap height={30} />
              <OrganizationEmDetails>
                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Organization Category
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {getOrganizationCategoryName(
                      fromGblobalorgDetails?.registration_type
                    ) || "N/A"}
                  </Typography>
                </OrganizationBx>
                {/* <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Domain Name
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary" textCase="capitalize">
                {fromGblobalorgDetails?.domain_name}
              </Typography>
            </OrganizationBx> */}
                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Industry Type
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {getOrganizationIndustryType(
                      fromGblobalorgDetails?.industry_type
                    ) || "N/A"}
                  </Typography>
                </OrganizationBx>
                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Organization PAN
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.pan || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Organization TAN
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.tan_no || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Date Of Establishment
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.date_of_org
                      ? formatToDDMMYYYY(
                          new Date(
                            getDateProperFormatForInput(
                              fromGblobalorgDetails?.date_of_org
                            )
                          )
                        )
                      : "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Payment Type
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.payment_type &&
                      fromGblobalorgDetails?.payment_type.join(", ")}
                  </Typography>
                </OrganizationBx>
                {fromGblobalorgDetails?.wages_type && (
                  <OrganizationBx>
                    <Typography variant="body2" mb={"0"}>
                      Wages Type
                    </Typography>
                    <Typography
                      variant="body1"
                      mb={"0"}
                      color="primary"
                      textCase="capitalize"
                    >
                      {fromGblobalorgDetails?.wages_type
                        ? fromGblobalorgDetails?.wages_type === "fixed_date"
                          ? "Fixed Days"
                          : "Monthly"
                        : "N/A"}
                    </Typography>
                  </OrganizationBx>
                )}
                {fromGblobalorgDetails?.wages_days && (
                  <OrganizationBx>
                    <Typography variant="body2" mb={"0"}>
                      Wages Days
                    </Typography>
                    <Typography
                      variant="body1"
                      mb={"0"}
                      color="primary"
                      textCase="capitalize"
                    >
                      {fromGblobalorgDetails?.wages_days}
                    </Typography>
                  </OrganizationBx>
                )}
                {/* <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Landline
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary" textCase="capitalize">
                {fromGblobalorgDetails?.landline || 'N/A'}
              </Typography>
            </OrganizationBx> */}
              </OrganizationEmDetails>

              <Divider gap={20} />
              <Flex justifyContent="space-between" gap={"10"}>
                <Typography variant="h5" mb={"0"}>
                  Organization Address
                </Typography>

                <FabButton
                  size="sm"
                  icon={<TbPencil />}
                  onClick={handleOpenOrgAddressModal}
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
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.address || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    City/District
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.city || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    State
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {getStateName(fromGblobalorgDetails?.state)}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Country
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    India
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Pin Code
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.pincode || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Locality
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.locality || "N/A"}
                  </Typography>
                </OrganizationBx>

                <OrganizationBx>
                  <Typography variant="body2" mb={"0"}>
                    Landmark
                  </Typography>
                  <Typography
                    variant="body1"
                    mb={"0"}
                    color="primary"
                    textCase="capitalize"
                  >
                    {fromGblobalorgDetails?.landmark || "N/A"}
                  </Typography>
                </OrganizationBx>
              </OrganizationEmDetails>
              <Divider gap={20} />
              <Flex justifyContent="space-between" gap={"10"}>
                <Typography variant="h5" mb={"0"}>
                  Organization Act
                </Typography>
                {fromGblobalorgDetails.org_acts.length > 0 && (
                  <FabButton
                    size="sm"
                    icon={<TbPencil />}
                    onClick={() => handleOpenOrgActNameModal()}
                    variant="filled"
                    shape="box"
                  />
                )}
              </Flex>
              <Gap height={30} />
              {fromGblobalorgDetails.org_acts.length === 0 && (
                <Button
                  color="primary"
                  icon={<TbCirclePlus />}
                  onClick={handleOpenOrgActNameModal}
                >
                  Add Organization Act
                </Button>
              )}
              {fromGblobalorgDetails?.org_acts?.map((item, index) => (
                <>
                  <OrganizationEmDetails key={index}>
                    <OrganizationBx>
                      <Typography variant="body2" mb={"0"}>
                        Act Name
                      </Typography>
                      <Typography
                        variant="body1"
                        mb={"0"}
                        color="primary"
                        textCase="capitalize"
                      >
                        {item?.act_name || "N/A"}
                      </Typography>
                    </OrganizationBx>

                    <OrganizationBx>
                      <Typography variant="body2" mb={"0"}>
                        Reg No.
                      </Typography>
                      <Typography
                        variant="body1"
                        mb={"0"}
                        color="primary"
                        textCase="capitalize"
                      >
                        {item?.reg_no || "N/A"}
                      </Typography>
                    </OrganizationBx>
                  </OrganizationEmDetails>
                </>
              ))}
            </>
          ) : (
            <>
              <RegisterBx>
                <RegisterLogo>
                  <Logo/>
                </RegisterLogo>
              </RegisterBx>
              <Gap height={40} />
              <Typography variant="body1" align="center" mb="0">
              Registration Submitted Successfully
              </Typography>

              <Gap height={30} />
               <Row>
                <Col xs={12} md={6} m="auto">
              <Typography variant="h2" lineHeight="1.25" color="primary" align="center" mb="">
               Thanks for registering with Techwens
              </Typography>
              </Col>


              <Col xs={12} md={7} m="auto">
              <Typography variant="body1" mb="0" align="center">
                Kindly wait for the approval process to be completed. Once
                approved, you will receive a notification via email on your
                registered email address. Thank you for your patience.
              </Typography>
              </Col>
              </Row>

             
              <Gap height={30} />
              <Flex justifyContent="center">
                <Button
                  color="primary"
                  variant="contained"
                  size="medium"
                  onClick={() => {
                    localStorage.removeItem("hrms_token");
                    localStorage.removeItem("hrms_admin_token");
                    // setUser(null);
                    if (window.location.pathname.startsWith("/admin")) {
                      navigate("/admin-login");
                    } else {
                      navigate("/");
                    }
                    window.location.reload();
                  }}
                >
                  CONFIRM
                </Button>
              </Flex>
            </>
          )}
        </>
      )}

      {/* Organization-Details-Modal */}
      <Dialog
        title="Organization Details"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={orgDetailsModal}
        onClose={handleCloseOrgDetailsModal}
        onSubmit={() => handleClick()}
        btnLoading={createUpdateLoading}
        separator
      >
        <Row rowGap>
          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(
                ORGANIZATION_FORM_FIELDS.registration_type.name
              )}
            />
          </Col>
          {/* <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.domain_name.name)}
            />
          </Col> */}

          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(
                ORGANIZATION_FORM_FIELDS.industry_type.name
              )}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.pan.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.tan_no.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.date_of_org.name)}
              valueSinc
              onKeyDown={(e) => e.preventDefault()}
            />
          </Col>

          <Col sm={6}>
            {/* <SelectField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.payment_type.name)}
            /> */}
            <SelectFieldMulti
              {...getInputFieldProps(
                ORGANIZATION_FORM_FIELDS.payment_type.name
              )}
            />
          </Col>
          {orgProfile.payment_type.includes("wages") && (
            <Col sm={6}>
              <SelectField
                {...getInputFieldProps(
                  ORGANIZATION_FORM_FIELDS.wages_type.name
                )}
              />
            </Col>
          )}

          {/* {safeString(orgProfile.payment_type).toLowerCase() === "wages" && safeString(orgProfile.wages_type).toLowerCase() === 'fixed_date' && <Col sm={6}>
            <InputField    {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.wages_days.name)}
            />
          </Col>
          } */}
          {orgProfile.payment_type.includes("wages") &&
            safeString(orgProfile.wages_type).toLowerCase() ===
              "fixed_date" && (
              <Col sm={6}>
                <InputField
                  {...getInputFieldProps(
                    ORGANIZATION_FORM_FIELDS.wages_days.name
                  )}
                />
              </Col>
            )}

          {/* <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.landline.name)}
            />
          </Col> */}
        </Row>
      </Dialog>

      {/* Organization-Details-Modal */}

      {/* Organization-Act-Modal */}
      <Dialog
        title="Organization Act Name"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={orgActNameModal}
        onClose={handleCloseOrgActNameModal}
        onSubmit={() => handleClick(undefined, "ACT_NO")}
        btnLoading={createUpdateLoading}
        separator
      >
        {orgAcName?.map((item, index) => (
          <Row rowGap key={index} mb={20}>
            <Col sm={9}>
              <Row>
                <Col sm={6}>
                  <InputField
                    fullWidth
                    label="Act Name"
                    placeholder="Type Here..."
                    type="text"
                    value={item.actName}
                    onChange={(e) =>
                      handleChange(index, "actName", e.target.value)
                    }
                    valueSinc={!!item.actName}
                  />
                </Col>
                <Col sm={6}>
                  <InputField
                    fullWidth
                    label="Reg No."
                    placeholder="Type Here..."
                    type="text"
                    value={item.regNo}
                    onChange={(e) =>
                      handleChange(index, "regNo", e.target.value)
                    }
                    valueSinc={!!item.regNo}
                  />
                </Col>
              </Row>
            </Col>

            <Col sm={3}>
              <Flex gap={10}>
                {index === orgAcName.length - 1 && (
                  <FabButton
                    color="primary"
                    icon={<RiAddFill size={"small"} />}
                    onClick={handleAddRow}
                    shape="box"
                    variant="outlined"
                  />
                )}
                <FabButton
                  color="primary"
                  icon={<RiDeleteBinLine />}
                  disabled={orgAcName.length === 1 && true}
                  onClick={() => handleDeleteRow(index)}
                  shape="box"
                  variant="outlined"
                />
              </Flex>
            </Col>
          </Row>
        ))}
      </Dialog>
      {/* Organization-Act-Modal */}

      {/* Organization-Address-Modal */}
      <Dialog
        title="Organization Address"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={orgAddressModal}
        onClose={handleCloseOrgAddressModal}
        onSubmit={() => handleClick()}
        btnLoading={createUpdateLoading}
        separator
      >
        <Row rowGap>
          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.address.name)}
            />
          </Col>
          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.city.name)}
            />
          </Col>

          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.state.name)}
              options={stateList || []}
            />
          </Col>

          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.country.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.pincode.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.locality.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.landmark.name)}
            />
          </Col>
        </Row>
      </Dialog>
      {/* Organization-Address-Modal */}

      <Snackbar
        message={snackbarMessage}
        color={snackColor}
        variant="contained"
        size="medium"
        position="top-right"
        onClose={closeSnackbar}
        onOpen={snackbarVisible}
        loading={false}
        duration={3000}
      />
    </>
  );
}

export default OrganisationProfile;
