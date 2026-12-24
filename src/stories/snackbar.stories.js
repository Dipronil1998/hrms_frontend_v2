import React, { useState } from "react";
import { action } from "@storybook/addon-actions";
import { Snackbar } from "../ppui"; // Update with your Snackbar's import path
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

export default {
  title: "Components/Snackbar",
  component: Snackbar,
  parameters: {
    layout: "centered",
  },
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
    position: {
      control: {
        type: "select",
        options: [
          "top-left",
          "top-center",
          "top-right",
          "bottom-left",
          "bottom-center",
          "bottom-right",
        ],
      },
    },
    onOpen: { control: "boolean" },
    clearable: { control: "boolean" },
  },
};

// Utility function to handle open/close state in examples
const SnackbarWrapper = (args) => {
  const [open, setOpen] = useState(args.onOpen);
  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        style={{
          padding: "8px 16px",
          marginBottom: "16px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        Show Snackbar
      </button>
      <Snackbar
        {...args}
        onOpen={open}
        onClose={() => {
          setOpen(false);
          action("Snackbar Closed")();
        }}
      />
    </div>
  );
};

// Default Snackbar
export const Default = (args) => <SnackbarWrapper {...args} />;
Default.args = {
  message: "This is a default notification.",
  color: "primary",
  variant: "contained",
  position: "top-right",
  duration: 3000,
  onOpen: false,
  clearable: false,
  icon: null,
};

// Snackbar with Icon
export const WithIcon = (args) => <SnackbarWrapper {...args} />;
WithIcon.args = {
  message: "Operation completed successfully.",
  color: "success",
  variant: "filled",
  position: "bottom-left",
  duration: 4000,
  onOpen: false,
  clearable: true,
  icon: <FaCheckCircle />,
};

// Outlined Snackbar
export const Outlined = (args) => <SnackbarWrapper {...args} />;
Outlined.args = {
  message: "This is an outlined snackbar.",
  color: "info",
  variant: "outlined",
  position: "top-center",
  duration: 5000,
  onOpen: false,
  clearable: true,
};

// Danger Snackbar
export const DangerSnackbar = (args) => <SnackbarWrapper {...args} />;
DangerSnackbar.args = {
  message: "Something went wrong!",
  color: "danger",
  variant: "contained",
  position: "bottom-right",
  duration: 4000,
  onOpen: false,
  clearable: true,
  icon: <FaExclamationTriangle />,
};

// Snackbar at different positions
export const Positions = (args) => (
  <>
    {[
      "top-left",
      "top-center",
      "top-right",
      "bottom-left",
      "bottom-center",
      "bottom-right",
    ].map((pos) => (
      <SnackbarWrapper
        {...args}
        key={pos}
        position={pos}
        message={`Snackbar at ${pos}`}
      />
    ))}
  </>
);
Positions.args = {
  color: "primary",
  variant: "contained",
  duration: 3000,
  onOpen: false,
  clearable: true,
  icon: <FaCheckCircle />,
};

// Snackbar with custom duration
export const CustomDuration = (args) => <SnackbarWrapper {...args} />;
CustomDuration.args = {
  message: "This notification will disappear in 10 seconds.",
  color: "warning",
  variant: "filled",
  position: "top-right",
  duration: 10000, // 10 seconds
  onOpen: false,
  clearable: true,
  icon: <FaExclamationTriangle />,
};
