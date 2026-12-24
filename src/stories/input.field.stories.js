import React from "react";

import { InputField } from "../ppui";

export default {
  title: "Form Elements/InputField",
  component: InputField,
  //   parameters: {
  //     layout: 'centered',
  //   },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select", options: ["outlined", "filled", "standard"] },
    },
    size: {
      control: { type: "select", options: ["sm", "md", "lg"] },
    },
    color: {
      control: {
        type: "select",
        options: ["primary", "secondary", "success", "danger", "default"],
      },
    },
    disabled: {
      control: "boolean",
    },
    error: {
      control: "boolean",
    },
    required: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
    type: {
      control: {
        type: "select",
        options: ["text", "password", "email", "number"],
      },
    },
  },
};

// Template for InputField stories
const Template = (args) => <InputField {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: "Default Input",
  placeholder: "Enter text",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "",
  disabled: false,
  required: false,
  fullWidth: false,
  color: "primary",
  type: "text",
};

export const WithHelperText = Template.bind({});
WithHelperText.args = {
  label: "With Helper Text",
  placeholder: "Enter text",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "Helper text here",
  disabled: false,
  required: false,
  fullWidth: false,
  color: "primary",
  type: "text",
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  label: "Error Input",
  placeholder: "Enter text",
  variant: "outlined",
  size: "md",
  error: true,
  helperText: "This is an error",
  disabled: false,
  required: false,
  fullWidth: false,
  color: "primary",
  type: "text",
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled Input",
  placeholder: "Enter text",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "",
  disabled: true,
  required: false,
  fullWidth: false,
  color: "primary",
  type: "text",
};

export const FullWidth = Template.bind({});
FullWidth.args = {
  label: "Full Width Input",
  placeholder: "Enter text",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "",
  disabled: false,
  required: false,
  fullWidth: true,
  color: "primary",
  type: "text",
};

export const PasswordInput = Template.bind({});
PasswordInput.args = {
  label: "Password",
  placeholder: "Enter your password",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "",
  disabled: false,
  required: true,
  fullWidth: false,
  color: "primary",
  type: "password",
};
