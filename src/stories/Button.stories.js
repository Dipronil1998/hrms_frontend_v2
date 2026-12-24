import { action } from "@storybook/addon-actions";
import React from "react";

import { Button } from "../ppui/button";
import { logger } from "../utils/logger.js";
import { TbSend } from "react-icons/tb";

export default {
  title: "Elements/Button",
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: {
        type: "select",
        options: [
          "default",
          "primary",
          "secondary",
          "success",
          "danger",
          "warning",
          "info",
          "light",
          "dark",
        ],
      },
    },
    variant: {
      control: {
        type: "select",
        options: ["text", "outlined", "filled", "contained"],
      },
    },
    Colorvariant: {
      control: { type: "select", options: ["main", "light", "dark"] },
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    fullWidth: { control: "boolean" },
    icon: { control: "none" }
  },
  args: {
    onClick: action("clicked"), // Initializes the onClick handler for all stories
  },
};

const Template = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: "Default Button",
  color: "default",
  variant: "text",
  onClick: () => logger.log("Primary Contained Button Clicked!"),
};


export const Contained = Template.bind({});
Contained.args = {
  children: "Default Contained Button",
  color: "default",
  variant: "contained",
};

export const Outlined = Template.bind({});
Outlined.args = {
  children: "Default Outlined Button",
  color: "default",
  variant: "outlined",
};

export const Filed = Template.bind({});
Filed.args = {
  children: "Default Filed Button",
  color: "default",
  variant: "filled",
};
export const WithIconButton = Template.bind({});
WithIconButton.args = {
  children: " Button",
  color: "primary",
  variant: "contained",
  icon:<TbSend/>,
};

export const LoadingButton = Template.bind({});
LoadingButton.args = {
  children: "Primary Contained Button",
  color: "primary",
  variant: "contained",
  loading:true,
};

export const PrimaryContained = Template.bind({});
PrimaryContained.args = {
  children: "Primary Contained Button",
  color: "primary",
  variant: "contained",
};

export const PrimaryOutlined = Template.bind({});
PrimaryOutlined.args = {
  children: "Primary Outlined Button",
  color: "primary",
  variant: "outlined",
};

export const PrimaryFiled = Template.bind({});
PrimaryFiled.args = {
  children: "Primary Filed Button",
  color: "primary",
  variant: "filled",
};

export const PrimaryText = Template.bind({});
PrimaryText.args = {
  children: "Primary Text Button",
  color: "primary",
  variant: "text",
};

// Secondary Variants
export const SecondaryContained = Template.bind({});
SecondaryContained.args = {
  children: "Secondary Contained Button",
  color: "secondary",
  variant: "contained",
};

export const SecondaryOutlined = Template.bind({});
SecondaryOutlined.args = {
  children: "Secondary Outlined Button",
  color: "secondary",
  variant: "outlined",
};

export const SecondaryFiled = Template.bind({});
SecondaryFiled.args = {
  children: "Secondary Filed Button",
  color: "secondary",
  variant: "filled",
};

export const SecondaryText = Template.bind({});
SecondaryText.args = {
  children: "Secondary Text Button",
  color: "secondary",
  variant: "text",
};

// Success Variants
export const SuccessContained = Template.bind({});
SuccessContained.args = {
  children: "Success Contained Button",
  color: "success",
  variant: "contained",
};

export const SuccessOutlined = Template.bind({});
SuccessOutlined.args = {
  children: "Success Outlined Button",
  color: "success",
  variant: "outlined",
};

export const SuccessFiled = Template.bind({});
SuccessFiled.args = {
  children: "Success Filed Button",
  color: "success",
  variant: "filled",
};

export const SuccessText = Template.bind({});
SuccessText.args = {
  children: "Success Text Button",
  color: "success",
  variant: "text",
};

export const FullWidth = Template.bind({});
FullWidth.args = {
  children: "Disabled Button",
  color: "primary",
  variant: "contained", // Contained variant but disabled
  fullWidth: true,
};

// Disabled Variants

export const Disabled = Template.bind({});
Disabled.args = {
  children: "Disabled Button",
  color: "primary",
  variant: "contained", // Contained variant but disabled
  disabled: true,
};

export const DisabledPrimary = Template.bind({});
DisabledPrimary.args = {
  children: "Disabled Primary Button",
  color: "primary",
  variant: "contained",
  disabled: true,
};

export const DisabledSecondary = Template.bind({});
DisabledSecondary.args = {
  children: "Disabled Secondary Button",
  color: "secondary",
  variant: "outlined",
  disabled: true,
};

export const DisabledSuccess = Template.bind({});
DisabledSuccess.args = {
  children: "Disabled Success Button",
  color: "success",
  variant: "filled",
  disabled: true,
};
