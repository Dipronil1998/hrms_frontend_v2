import React, { useState } from "react";
import Switchbox from "../ppui";

export default {
  title: "Components/Switchbox",
  component: Switchbox,
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: {
        type: "select",
        options: ["default", "primary", "secondary", "danger"],
      },
    },
    size: {
      control: {
        type: "select",
        options: ["sm", "md", "lg"],
      },
    },
    lableFirst: {
      control: "boolean",
    },
    lableBold: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    error: {
      control: "boolean",
    },
  },
};

const Template = (args) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(!checked);
  };

  return <Switchbox {...args} checked={checked} onChange={handleChange} />;
};

export const Default = Template.bind({});
Default.args = {
  label: "Default Switch",
  color: "default",
  size: "md",
};

export const Primary = Template.bind({});
Primary.args = {
  label: "Primary Switch",
  color: "primary",
  size: "md",
};

export const LargeSwitch = Template.bind({});
LargeSwitch.args = {
  label: "Large Switch",
  color: "primary",
  size: "lg",
};

export const DisabledSwitch = Template.bind({});
DisabledSwitch.args = {
  label: "Disabled Switch",
  color: "default",
  size: "md",
  disabled: true,
};

export const WithError = Template.bind({});
WithError.args = {
  label: "Switch with Error",
  color: "danger",
  size: "md",
  error: true,
};

export const LeftLabel = Template.bind({});
LeftLabel.args = {
  label: "Switch with Label on Left",
  color: "default",
  size: "md",
  lableFirst: true,
};
