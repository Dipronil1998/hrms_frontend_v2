import React from "react";

import PriceCardStyle from "../../../global.module.scss";
import { Box } from "../../../ppui/elements";
import { Typography } from "../../../ppui/typography";
function Container() {
  return (
    <>
      <Typography
        variant="h1"
        className={PriceCardStyle.priceCard}
        color="dark"
        ellipsis
      >
        Container
      </Typography>
      <Typography variant="body1">
        {`The container centers your content horizontally. It's the most basic
        layout element.`}
      </Typography>
      <Box className={PriceCardStyle.priceCard}>Container</Box>
      <Typography
        component="h1"
        variant="h1"
        color="primary"
        colorVariant="light"
      >
        Container
      </Typography>
    </>
  );
}

export default Container;
