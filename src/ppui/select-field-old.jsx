import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
import { rgba } from "polished";
import { theme } from "../theme";
import { Box, Flex } from "./layout";
import { IoIosArrowDown } from "react-icons/io";
import Ripple from "./ripple";
import { IoClose } from "react-icons/io5";

const SelectWrapper = styled("div")(({
  variant,
  suffix,
  error,
  disabled,
  mainColor,
  errorColor,
  isFocused,
  fullWidth,
  size,
  label,
  labelBold,
  dropdownVisible,
  dropdownUp,
}) => {
  const isOutlined = variant === "outlined" || variant === "standard";
  const borderColor = error ? errorColor : rgba(theme.colors.default.main, 1);
  const hoverColor = error ? errorColor : rgba(mainColor, 0.5);
  const sizeStyles = {
    sm: {
      padding: `0.375rem 0.75rem`,
      paddingInlineStart: suffix && "1.875rem",
      paddingInlineEnd: "1.875rem",
      fontSize: "0.875rem",
      lineHeight: "1.3125rem",
      fieldsetTop: variant === "standard" ? ".9375rem" : "-0.5rem",
      fieldsetHeight: variant === "standard" ? "2.6875rem" : `2.5625rem`,
      fieldsetNoLabelHeight: "2.0625rem",
      LableTop: variant === "standard" ? "-0.9357rem" : "1.03125rem",
      iconSize: "1.25rem",
      suffixTop: label
        ? variant === "standard"
          ? "2.53125rem"
          : "1.03125rem"
        : "1.03125rem",
    },
    md: {
      padding: "0.5rem 1rem",
      lineHeight: "1.5rem",
      paddingInlineStart: suffix && "2.25rem",
      paddingInlineEnd: "2.25rem",
      fontSize: "0.875rem",
      fieldsetTop: variant === "standard" ? "1rem" : "-0.5rem",
      fieldsetHeight: variant === "standard" ? "3.25rem" : "3rem",
      fieldsetNoLabelHeight: "2.5rem",
      LableTop: variant === "standard" ? "-0.9357rem" : "1.25rem",
      iconSize: "1.25rem",
      suffixTop: label
        ? variant === "standard"
          ? "3rem"
          : "1.25rem"
        : "1.25rem",
    },
    lg: {
      padding: "0.6875rem 1.25rem",
      paddingInlineStart: suffix && "2.5rem",
      paddingInlineEnd: "2.5rem",
      fontSize: "1.25rem",
      lineHeight: "1.875rem",
      fieldsetTop: variant === "standard" ? "1.25rem" : "-0.5rem",
      fieldsetHeight: variant === "standard" ? "4.125rem" : "3.75rem",
      fieldsetNoLabelHeight: "3.625rem",
      LableTop: variant === "standard" ? "-0.9357rem" : "1.625rem",
      iconSize: "1.875rem",
      suffixTop: label
        ? variant === "standard"
          ? "3.75rem"
          : "1.625rem"
        : "1.625rem",
    },
  };
  return {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    width: "100%",
    maxWidth: fullWidth ? "100%" : "15rem",
    input: {
      width: "100%",
      padding: sizeStyles[size].padding, // Apply size-based padding
      paddingInlineStart: sizeStyles[size].paddingInlineStart, // Apply size-based paddingInlineStart
      paddingInlineEnd: sizeStyles[size].paddingInlineEnd, // Apply size-based paddingInlineStart
      fontSize: sizeStyles[size].fontSize, // Apply size-based font size
      lineHeight: sizeStyles[size].lineHeight,
      borderRadius: isOutlined ? theme.radius.element : "0",
      border: "none",
      textOverflow: "ellipsis",
      backgroundColor: disabled
        ? "#f5f5f5"
        : variant === "filled"
          ? rgba(mainColor, 0.1)
          : theme.colors.light.light,
      color: error ? errorColor : theme.colors.default.dark,
      transition: "border-color 0.3s, background-color 0.3s",
      boxShadow:
        variant === "filled" ? `0 1px 2px ${rgba(mainColor, 0.2)}` : "none",
      outline: "none",
      order: variant === "standard" ? "1" : "0",
      "&:hover": {
        "& ~ fieldset:not(.focused)": {
          borderColor: !disabled && hoverColor,
        },
      },

      "&:focus": {
        boxShadow:
          variant === "filled" ? `0 0 0 2px ${rgba(mainColor, 0.2)}` : "none",
      },

      "&:disabled": {
        cursor: "not-allowed",
        backgroundColor: theme.colors.light.main,
        color:theme.colors.default.dark,
      },
    },

    label: {
      position: variant === "standard" ? "static" : "absolute",
      left:
        variant === "standard"
          ? "0"
          : suffix
            ? `calc(${sizeStyles[size].paddingInlineStart} - 0.5rem)`
            : "0.625rem",
      top: sizeStyles[size].LableTop,
      transform: variant === "standard" ? "translateY(0)" : "translateY(-50%)",
      color: error ? errorColor : rgba(theme.colors.default.dark, 0.75),
      fontSize: sizeStyles[size].fontSize, // Dynamic font size
      fontWeight: labelBold && 600,
      paddingInline: variant !== "standard" && "0.5rem",
      pointerEvents: "none",
      transition: "all 0.2s ease",
      textTransform: "capitalize",
      order: variant === "standard" ? "0" : "1",

      "&.focused": {
        top: variant === "standard" ? "-0.9357rem" : "0",
        fontSize:
          variant === "standard" ? sizeStyles[size].fontSize : "0.75rem",
        color: error ? errorColor : rgba(mainColor, 0.5),
      },

      "&.error": {
        color: errorColor,
      },
      "& .required": {
        color: theme.colors.danger.main,
        display: "inline-block",
      },
      "&.disabled": {
        color: "#9e9e9e",
      },
    },

    fieldset: {
      width: "100%",
      height: sizeStyles[size].fieldsetHeight, // Apply dynamic height based on size
      fontSize: variant === "standard" ? sizeStyles[size].fontSize : "0.75rem",
      position: "absolute",
      left: 0,
      top: sizeStyles[size].fieldsetTop,
      margin: 0,
      padding: "0 0.625rem",
      paddingInlineStart: `calc(${sizeStyles[size].paddingInlineStart} - 0.5rem)`, // Apply size-based paddingInlineStart
      pointerEvents: "none",
      outline: "none",
      border: isOutlined ? `0.0625rem solid ${borderColor}` : "none",
      borderRadius: isOutlined ? theme.radius.element : "0",
      color: isFocused || error ? mainColor : theme.colors.default.dark,
      transition: "all 0.2s ease",
      order: variant === "standard" ? "1" : "0",
      "&.noLabel": {
        top: 0,
        height: sizeStyles[size].fieldsetNoLabelHeight,
      },
      "& legend": {
        paddingInline: 0,
        opacity: 0,
        maxWidth: 0,
        overflow: "hidden",
        fontWeight: labelBold && 600,
        "& span": {
          paddingInline: "0.5rem",
          display: "inline-flex",
          whiteSpace: "nowrap",
        },
      },

      // Change styles when focused
      "&.focused": {
        color: mainColor,
        borderColor: error ? errorColor : rgba(mainColor, 0.35),
        "& legend": {
          maxWidth: variant === "standard" ? 0 : "100%",
        },
      },

      // Error state
      "&.error": {
        color: errorColor,
      },
    },

    ".helperText": {
      fontSize: "0.75rem",
      color: error ? errorColor : "#666",
      marginTop: "0.25rem",
      order: variant === "standard" ? "1" : "0",
    },

    ".placeholder": {
      position: "absolute",
      left: "0.75rem",
      top: "1.5rem",
      color: "#aaa",
      pointerEvents: "none",
      transition: "all 0.2s ease",
      opacity: isFocused ? 0 : 1, // Make placeholder invisible on focus
    },
    ".suffix,.prefix,.close": {
      width: sizeStyles[size].iconSize,
      height: sizeStyles[size].iconSize,
      fontSize: sizeStyles[size].fontSize,
      transform: "translateY(-50%)",
      top: sizeStyles[size].suffixTop,
      position: "absolute",
      textTransform: "uppercase",
      // pointerEvents:'none',
    },
    ".suffix": {
      left: "0.625rem",
    },
    ".prefix": {
      right: "0.625rem",
      pointerEvents:disabled && "none",
      color:  disabled ? borderColor : hoverColor,
    },
    ".close": {
      right: "1.875rem",
      pointerEvents: "all",
    },
    ".dropdown": {
      listStyle: "none",
      margin: 0,
      padding: "0.5rem 0",
      position: "absolute",
      top: dropdownUp ? "auto" : "100%", // Open above or below
      bottom: dropdownUp ? "100%" : "auto", // Open above or below
      left: 0,
      width: "100%",
      backgroundColor: theme.colors.light.main, // Adjust dropdown background color
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Subtle shadow for depth
      borderRadius: theme.radius.element,
      zIndex: 10,
      maxHeight: "200px", // Max height to avoid large lists
      overflowY: "auto", // Scroll for large lists
      transition: "opacity 0.3s ease-in-out, transform 0.3s ease-in-out",
      opacity: dropdownVisible ? 1 : 0, // Smooth dropdown appearance
      transform: dropdownVisible ? "scaleY(1)" : "scaleY(0)", // Dropdown scaling effect
      transformOrigin: dropdownUp ? "bottom" : "top", // Scale from the correct direction
      pointerEvents: dropdownVisible ? "auto" : "none", // Disable pointer events when closed
    },

    ".dropdownItem, .no-options": {
      padding: sizeStyles[size].padding,
      cursor: "pointer",
      fontSize: sizeStyles[size].fontSize,
      color: theme.colors.default.dark,
      backgroundColor: "transparent",
      transition: "background-color 0.2s ease, color 0.2s ease",
      position: "relative",
      overflow: "hidden",
      "&:hover": {
        backgroundColor: rgba(mainColor, 0.15), // Change background on hover
        color: theme.colors.primary.main, // Change text color on hover
      },

      "&.selected": {
        backgroundColor: rgba(mainColor, 0.5),
        borderBlockEnd: `solid 0.0625rem ${rgba(mainColor, 0.1)} `,
        color: theme.colors.light.main,
      },
    },
  };
});

export const SelectField = ({
  label,
  required,
  placeholder = "",
  variant = "outlined",
  size = "md",
  labelBold,
  error = false,
  helperText = "",
  disabled = false,
  fullWidth = false,
  color = "primary",
  options = [],
  value: propValue,
  suffix,
  onChange,
  noOptionsMessage = "No options found",
  searchable = false,
  multiple = false,
  valueSinc = false,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState(propValue || (multiple ? [] : ""));
  const [searchValue, setSearchValue] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownUp, setDropdownUp] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const mainColor = theme.colors[color]?.main || theme.colors.default.main;
  const errorColor = theme.colors.danger.main;

  const handleOptionSelect = (selectedOption) => {
    if (multiple) {
      setValue((prev) => {
        const isSelected = prev.includes(selectedOption.value);
        const newValue = isSelected
          ? prev.filter((v) => v !== selectedOption.value)
          : [...prev, selectedOption.value];
        if (onChange) onChange(newValue, props.name);

        return newValue;
      });
    } else {
      setValue(selectedOption.label);
      setDropdownVisible(false);
      if (onChange) onChange(selectedOption.value, props.name);
    }
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownVisible(false);
      setSearchValue(""); // Clear search on close
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setValue(propValue || (multiple ? [] : ""));
  }, [propValue, multiple]);

  useEffect(() => {
    if (dropdownVisible && inputRef.current) {
      const inputRect = inputRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const dropdownHeight = 200;
      setDropdownUp(viewportHeight - inputRect.bottom < dropdownHeight);
    }
  }, [dropdownVisible]);

  // const sortedOptions = [...options].sort((a, b) =>
  //   a.label.localeCompare(b.label)
  // );
  // Sort options once

  useEffect(() => {
    const sortedOptions = [...options].sort((a, b) =>
      a.label.localeCompare(b.label)
    ); // Sort options once

    if (searchValue && searchable) {
      const filtered = sortedOptions.filter((option) =>
        option.label.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredOptions(filtered);
    } else {
      setFilteredOptions(sortedOptions); // Use sorted options
    }
  }, [searchValue, searchable, options]);

  const getCharLimit = () => {
    if (inputRef.current) {
      const inputWidth = inputRef.current.clientWidth; // Get the input width
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = window.getComputedStyle(inputRef.current).font; // Get the font style
      const charWidth = ctx.measureText("M").width; // Get average character width
      return Math.floor(inputWidth / charWidth); // Return the max characters that can fit
    }
    return 20; // Default character limit if input ref is not available
  };

  const displayedValue = multiple
    ? (() => {
        const selectedOptions = options.filter((opt) =>
          value.includes(opt.value)
        );

        // If there are no selected options, return an empty string
        if (selectedOptions.length === 0) return "";

        const charLimit = getCharLimit();
        let charCount = 0;
        const visibleOptions = [];

        // Ensure at least one label is displayed, even if pre-selected, before adding +count
        for (const opt of selectedOptions) {
          if (
            visibleOptions.length === 0 ||
            (charCount + opt.label.length <= charLimit &&
              visibleOptions.length < 3)
          ) {
            visibleOptions.push(opt.label);
            charCount += opt.label.length + 2;
          } else {
            break;
          }
        }

        const remainingCount = selectedOptions.length - visibleOptions.length;
        return remainingCount > 0
          ? `${visibleOptions.join(", ")} +${remainingCount}`
          : visibleOptions.join(", ");
      })()
    : value;

  const clearSelection = () => {
    setValue(multiple ? [] : ""); // Clear selected options
    setSearchValue(""); // Clear search input
    setDropdownVisible(true);
    if (onChange) onChange(multiple ? [] : "", props.name); // Notify parent component
  };
  return (
    <SelectWrapper
      variant={variant}
      error={error}
      disabled={disabled}
      mainColor={mainColor}
      errorColor={errorColor}
      isFocused={focused}
      fullWidth={fullWidth}
      size={size}
      dropdownVisible={dropdownVisible}
      dropdownUp={dropdownUp}
      ref={dropdownRef}
      suffix={suffix}
      labelBold={labelBold}
      valueSinc={valueSinc}
    >
      {suffix && (
        <Flex className="suffix" alignItem="center" justifyContent="center">
          {suffix}
        </Flex>
      )}
      {((multiple && value.length > 0) || searchValue) && (
        <Flex
          className="close"
          alignItem="center"
          justifyContent="center"
          onClick={clearSelection}
        >
          <IoClose />
        </Flex>
      )}
      <Flex
        className="prefix"
        alignItem="center"
        justifyContent="center"
        onClick={clearSelection}
      >
        <IoIosArrowDown />
      </Flex>

      <input
        type="text"
        value={dropdownVisible && searchable ? searchValue : displayedValue} // Show searchValue while dropdown is open
        placeholder={
          variant === "standard"
            ? placeholder
            : focused && !value && !valueSinc
              ? placeholder
              : ""
        } // Conditional placeholder
        disabled={disabled}
        readOnly={!searchable || !dropdownVisible}
        onFocus={() => {
          setFocused(true);
          setDropdownVisible(true);
        }}
        onClick={(e) => {
          e.stopPropagation();
          setDropdownVisible(true);
        }}
        onChange={(e) => {
          if (searchable) {
            setSearchValue(e.target.value); // Update search input
          }
        }}
        onBlur={() => setFocused(false)}
        ref={inputRef}
        {...props}
      />
      {label && (
        <label
          className={`${focused || displayedValue ? "focused" : ""} ${error ? "error" : ""} ${disabled ? "disabled" : ""}`}
        >
          {label} {required && <Box className="required">*</Box>}
        </label>
      )}
      <fieldset
        className={`${focused || displayedValue ? "focused" : ""} ${error ? "error" : ""} ${!label && "noLabel"}`}
      >
        {label && (
          <legend>
            <span>
              {label}
              {required && <Box className="required">*</Box>}
            </span>
          </legend>
        )}
      </fieldset>
      {dropdownVisible && (
        <ul className="dropdown">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => handleOptionSelect(option)}
                className={`dropdownItem ${multiple && value.includes(option.value) ? "selected" : ""}`}
              >
                {option.label}
                <Ripple duration={1000} />
              </li>
            ))
          ) : (
            <li className="no-options">{noOptionsMessage}</li>
          )}
        </ul>
      )}
      {helperText && <span className="helperText">{helperText}</span>}
    </SelectWrapper>
  );
};

SelectField.propTypes = {
  label: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  variant: PropTypes.oneOf(["outlined", "filled", "standard"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  labelBold: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string,
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  color: PropTypes.oneOf([
    "primary",
    "secondary",
    "danger",
    "warning",
    "success",
    "info",
    "default",
  ]),
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
    })
  ),
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    ),
  ]),
  suffix: PropTypes.node,
  onChange: PropTypes.func,
  noOptionsMessage: PropTypes.string,
  searchable: PropTypes.bool,
  multiple: PropTypes.bool,
  valueSinc: PropTypes.bool,
};

SelectField.defaultProps = {
  placeholder: "",
  variant: "outlined",
  size: "md",
  error: false,
  helperText: "",
  disabled: false,
  fullWidth: false,
  color: "primary",
  options: [],
  noOptionsMessage: "No options found",
  searchable: false,
  multiple: false,
  valueSinc: false,
};

export default SelectField;
