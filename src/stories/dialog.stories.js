// Dialog.stories.jsx

import React, { useState } from "react";
import { Box, Button, Checkbox, Dialog, Switchbox, Typography } from "../ppui";

export default {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
};

const Template = (args) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Button onClick={handleOpen} variant="outlined">Open Dialog</Button>
      <Dialog {...args} open={open} onClose={handleClose} onSubmit={() => alert("Submitted")}>
        <Typography>This is a sample dialog content.</Typography>
      </Dialog>
    </>
  );
};

// Default Dialog
export const Default = Template.bind({});
Default.args = {
  title: "Default Dialog",
  closeButton: true,
  action: true,
  maxWidth: "md",
  fullWidth: false,
  fullPage: false,
  separator: false,
};

// Full Page Dialog
export const FullPage = Template.bind({});
FullPage.args = {
  title: "Full Page Dialog",
  fullPage: true,
  action: true,
};

// Large Dialog
export const LargeDialog = Template.bind({});
LargeDialog.args = {
  title: "Large Dialog",
  maxWidth: "lg",
  action: true,
};


export const WithCustomFooter = () => {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);
  const handleChange = (newChecked) => {
    alert(`You agree on our terms and conditions: ${newChecked}`);
  };

  return (
    <>
      <Button onClick={handleOpen} variant="outlined"> Open Dialog</Button>
      <Dialog
          title= "Dialog with Footer"
          fullWidth
          maxWidth="md"
          open={open}
          onClose={handleClose}
          onSubmit={() => alert("Submitted")}
          bgClose
          separator
          footer={
            <>
            <Box mr={"auto"}>
            <Checkbox
            color="secondary"
            onChange={handleChange}
            checked={true} 
            size="sm" label="I agree to the terms and conditions" // The label displayed next to the checkbox
            mr={"auto"}
            />
            </Box>
         
            <Button color="primary" onClick={handleClose} variant="outlined">
              Close
            </Button>
            <Button
              color="primary"
              onClick={() => alert("Custom Action")}
              variant="contained"
            >
              Footer Action
            </Button>
          </>
          }
        >
        </Dialog>
    </>
  );
};


// Dialog with Background Close
export const BgClose = Template.bind({});
BgClose.args = {
  title: "Background Close Dialog",
  bgClose: true,
  action: true,
};

// Dialog with Separator
export const WithSeparator = Template.bind({});
WithSeparator.args = {
  title: "Dialog with Separator",
  separator: true,
  action: true,
};

// Full Width Dialog
export const FullWidth = Template.bind({});
FullWidth.args = {
  title: "Full Width Dialog",
  fullWidth: true,
  action: true,
};

// Custom Action Alignment
export const CustomActionAlignment = Template.bind({});
CustomActionAlignment.args = {
  title: "Custom Action Alignment",
  actionAllign: "center",
  separator: true,
  action: true,
};
