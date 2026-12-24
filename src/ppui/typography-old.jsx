import styled from "styled-components";

import { theme } from "../theme";

export const Typography = styled(
  ({ component: Element = "p", className, ...props }) => (
    <Element className={className} {...props} />
  )
)((props) => {
  const {
    variant,
    fontSize,
    weight,
    lineHeight,
    mb,
    italic,
    align,
    decoration,
    ellipsis,
    color,
    colorVariant,
    sx,
  } = props;

  let size, fontWeight, marginBottom, opacify, colorValue;
  switch (variant) {
    case "h1":
      size = "60";
      fontWeight = 800;
      marginBottom = "30";
      break;
    case "h2":
      size = "40";
      fontWeight = 700;
      marginBottom = "20";
      break;
    case "h3":
      size = "32";
      fontWeight = 600;
      marginBottom = "24";
      break;
    case "h4":
      size = "25";
      fontWeight = 500;
      marginBottom = "20";
      break;
    case "h5":
      size = "20";
      fontWeight = 500;
      marginBottom = "18";
      break;
    case "h6":
      size = "18";
      fontWeight = 500;
      marginBottom = "15";
      break;
    case "body1":
      size = "16";
      fontWeight = 400;
      marginBottom = "12";
      break;
    case "body2":
      size = "14";
      fontWeight = 400;
      marginBottom = "10";
      break;
    default:
      size = "16";
      marginBottom = "10";
  }

  // Determine the font size for different breakpoints
  const defaultFontSize = size;
  const fontSizeValue = fontSize || defaultFontSize;
  const xsFontSize =
    typeof fontSizeValue === "object"
      ? fontSizeValue.xs || fontSizeValue
      : fontSizeValue;
  const mdFontSize =
    typeof fontSizeValue === "object"
      ? fontSizeValue.md || xsFontSize
      : xsFontSize;
  const lgFontSize =
    typeof fontSizeValue === "object"
      ? fontSizeValue.lg || mdFontSize
      : mdFontSize;
  const xlFontSize =
    typeof fontSizeValue === "object"
      ? fontSizeValue.xl || lgFontSize
      : lgFontSize;

  // Determine the font weight for different breakpoints
  const defaultFontWeight = fontWeight;
  const fontWeightValue = weight || defaultFontWeight;
  const xsFontWeight =
    typeof fontWeightValue === "object"
      ? fontWeightValue.xs || fontWeightValue
      : fontWeightValue;
  const mdFontWeight =
    typeof fontWeightValue === "object"
      ? fontWeightValue.md || xsFontWeight
      : xsFontWeight;
  const lgFontWeight =
    typeof fontWeightValue === "object"
      ? fontWeightValue.lg || mdFontWeight
      : mdFontWeight;
  const xlFontWeight =
    typeof fontWeightValue === "object"
      ? fontWeightValue.xl || lgFontWeight
      : lgFontWeight;

  // Determine the margin bottom for different breakpoints
  const defaultMarginBottom = marginBottom;
  const marginBottomValue = mb || defaultMarginBottom;
  const xsMarginBottom =
    typeof marginBottomValue === "object"
      ? marginBottomValue.xs || marginBottomValue
      : marginBottomValue;
  const mdMarginBottom =
    typeof marginBottomValue === "object"
      ? marginBottomValue.md || xsMarginBottom
      : xsMarginBottom;
  const lgMarginBottom =
    typeof marginBottomValue === "object"
      ? marginBottomValue.lg || mdMarginBottom
      : mdMarginBottom;
  const xlMarginBottom =
    typeof marginBottomValue === "object"
      ? marginBottomValue.xl || lgMarginBottom
      : lgMarginBottom;

  // Determine the line height for different breakpoints
  const lineHeightValue = lineHeight || 1.5;
  const xsLineHeight =
    typeof lineHeightValue === "object"
      ? lineHeightValue.xs || lineHeightValue
      : lineHeightValue;
  const mdLineHeight =
    typeof lineHeightValue === "object"
      ? lineHeightValue.md || xsLineHeight
      : xsLineHeight;
  const lgLineHeight =
    typeof lineHeightValue === "object"
      ? lineHeightValue.lg || mdLineHeight
      : mdLineHeight;
  const xlLineHeight =
    typeof lineHeightValue === "object"
      ? lineHeightValue.xl || lgLineHeight
      : lgLineHeight;

  // Determine the text alignment for different breakpoints
  const defaultAlign = "left";
  const alignValue = align || defaultAlign;
  const xsAlign =
    typeof alignValue === "object" ? alignValue.xs || alignValue : alignValue;
  const mdAlign =
    typeof alignValue === "object" ? alignValue.md || xsAlign : xsAlign;
  const lgAlign =
    typeof alignValue === "object" ? alignValue.lg || mdAlign : mdAlign;
  const xlAlign =
    typeof alignValue === "object" ? alignValue.xl || lgAlign : lgAlign;

  // Determine the color value
  if (color) {
    if (theme.colors[color]) {
      colorValue = colorVariant
        ? theme.colors[color][colorVariant]
        : theme.colors[color].main;
    } else {
      colorValue = color; // Use direct color value if not in theme
    }
  }

  return {
    color: colorValue,
    fontSize: `${xlFontSize / 16}rem`,
    fontWeight: xlFontWeight,
    lineHeight: xlLineHeight,
    marginBlockEnd: `${xlMarginBottom / 16}rem`,
    marginBlockStart: 0,
    fontStyle: italic ? "italic" : "normal",
    opacity: opacify,
    textAlign: xlAlign,
    textDecoration: decoration || "none",
    whiteSpace: ellipsis ? "nowrap" : "normal",
    overflow: ellipsis ? "hidden" : "visible",
    textOverflow: ellipsis ? "ellipsis" : "clip",
    // Responsive styles
    "@media (min-width: 1001px) and (max-width: 1200px)": {
      fontSize: `${lgFontSize / 16}rem`,
      fontWeight: lgFontWeight,
      lineHeight: lgLineHeight,
      textAlign: lgAlign,
      marginBlockEnd: `${lgMarginBottom / 16}rem`,
    },
    "@media (min-width: 601px) and (max-width: 1000px)": {
      fontSize: `${mdFontSize / 16}rem`,
      fontWeight: mdFontWeight,
      lineHeight: mdLineHeight,
      textAlign: mdAlign,
      marginBlockEnd: `${mdMarginBottom / 16}rem`,
    },
    "@media (max-width: 600px)": {
      fontSize: `${xsFontSize / 16}rem`,
      fontWeight: xsFontWeight,
      lineHeight: xsLineHeight,
      textAlign: xsAlign,
      marginBlockEnd: `${xsMarginBottom / 16}rem`,
    },
    ...sx,
  };
});
