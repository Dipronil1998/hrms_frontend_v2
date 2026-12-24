
import { TbCamera, TbEditCircle, TbPencil, TbUserEdit } from 'react-icons/tb';
import { Col, Dialog, FabButton, InputField, Row, Snackbar, Typography } from '../../ppui';
import { ORGANIZATION_FORM_FIELDS } from '../organization/profile/profile-contants';
import useOrganisationService from '../organization/profile/use-profile-service';
import { ContentBody, HeaderBorder, OrganizationSticky, PhotoIcon, PhotoUpload, ProfileHeaderIocn } from '../style';

import { useAuthContext } from '../../context/authContext';
import { logger } from '../../utils/logger';



const OrganizationStickyHeader = () => {




  const { 
    orgDetails:fromGblobalorgDetails,
  } = useAuthContext();
const {
    handleClick,
    fileInputRef,
    setPreviewURL,
    setSelectedFile,
    previewURL,
    setOrgProfile,
    getInputFieldProps,
    snackbarVisible,
    snackbarMessage,
    closeSnackbar,
    snackColor,
    openSnackbar,
    basicInfoModalOpen,
    handleClosebasicInfoModal,
    handleOpenbasicInfoModal,
    getOrganizationCategoryName,
    createUpdateLoading
  } = useOrganisationService();
   
  return (
 <>
        <OrganizationSticky>
           <ContentBody Padding>
 
          <ProfileHeaderIocn>
               <FabButton
                 size="sm"
                 icon={<TbPencil />}
                 onClick={handleOpenbasicInfoModal}
                 variant="filled"
                 shape="box"
               />
             </ProfileHeaderIocn>
 
             <Row alignItem="center">
               <Col sm={12}>
                 <Row alignItem="center">
                   <Col sm={"auto"}>
                     <PhotoUpload>
                      {
                        fromGblobalorgDetails?.path && fromGblobalorgDetails?.logo?"":   <TbUserEdit />
                      }
                    
                       <img src={`${fromGblobalorgDetails?.path+fromGblobalorgDetails?.logo}`}/>
                     </PhotoUpload>
                   </Col>
 
                   <Col sm={3}>
                     <HeaderBorder>
                       <Typography variant="h6" mb={10}>
                         {fromGblobalorgDetails?.org_name || 'N/A'}
                       </Typography>
                       <Typography variant="body2">{getOrganizationCategoryName(fromGblobalorgDetails?.registration_type ) || 'N/A'}</Typography>
                     </HeaderBorder>
                   </Col>
 
                  
 
                   <Col sm={2}>
                     <HeaderBorder>
                       <Typography variant="body1" mb={"0"}>
                         Contact Number
                       </Typography>
                       <Typography variant="body2" mb={"0"}>
                         {fromGblobalorgDetails?.phone || 'N/A'}
                       </Typography>
                   
                     </HeaderBorder>
                   </Col>
 
                   <Col sm={3}>
                     <Typography variant="body1" mb={"0"}>
                       Email ID
                     </Typography>
                     <Typography variant="body2" mb={"0"}>
                       {fromGblobalorgDetails?.email || 'N/A'}
                     </Typography>
                   </Col>
                 </Row>
               </Col>
             </Row>
           </ContentBody>
         </OrganizationSticky>
         <Dialog
        title="Basic Information"
        closeButton={true}
        fullWidth
        maxWidth="xs"
        open={basicInfoModalOpen}
        buttonName={"Update"}
        onClose={handleClosebasicInfoModal}
        onSubmit={handleClick}
        btnLoading={createUpdateLoading}
        separator
      >
        <Row rowGap>
        <Col sm={12} md={"auto"}>
            <PhotoUpload
              onClick={() => {
                if (fileInputRef.current) {
                  fileInputRef.current.click();
                }
              }}
            >
              {!previewURL &&
                <TbUserEdit />
              }
              <input
                type="file"
                id="image"
                name="image"
                onChange={(event) => {
                  const file = event.target.files[0]; 
                  if (file) {
                  
                    const maxSizeInBytes = 5 * 1024 * 1024; 
                    if (file.size > maxSizeInBytes) {
                      openSnackbar({
                        message: "File size should not exceed 5 MB.",
                        color: "danger",
                      });


                      return;
                    }
                    const allowedTypes = ["image/jpeg", "image/jpg", , "image/png"];

                    if (!allowedTypes.includes(file.type)) {
                      openSnackbar({
                        message: "Only JPG & PNG files are allowed.",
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
                <FabButton size="xs" variant="contained" color="primary" icon={previewURL ? <TbEditCircle /> : <TbCamera />} />
              </PhotoIcon>
            </PhotoUpload>
          </Col>
          <Col xs={12}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.org_name.name)}
            />
          </Col>
    
          <Col xs={12}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.phone.name)}
            />
          </Col>
    
          <Col xs={12}>
            <InputField
              {...getInputFieldProps(ORGANIZATION_FORM_FIELDS.email.name)}
            />
          </Col>
        </Row>
      </Dialog>

      <Snackbar
            message={snackbarMessage}
            color={snackColor}
            variant="contained"
            size="medium"
            position="top-right"
            onClose={
              closeSnackbar}
            onOpen={snackbarVisible}
            loading={false}
            duration={3000}
          />
         </>
  )
}

export default OrganizationStickyHeader