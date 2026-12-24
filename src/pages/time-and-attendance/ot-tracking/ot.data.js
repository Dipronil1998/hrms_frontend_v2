import { Avatar, Box, Flex, Typography } from "../../../ppui";

export const headers = [
  { key: "slNo", label: "SL.", isShortable: false, isVisible: true },
  {
    key: "name",
    label: "Employee Name",
    isClickable: true,
    isShortable: true,
    isVisible: true,
    isColumnSticky: "true",
    getValue: (rows,) => (
      <>
        <Flex alignItems="center" >
          <Avatar
            className={"avatarHover"}
            size="sm"
            color="secondary"
            initials={`${rows.name.trim().substring(0, 1).toUpperCase()}`} // Join the initials with a dot
            sx={{ marginInlineEnd: "0.625rem" }}
          />
          <Box wrap="nowrap">
            {rows.name}
            <Typography
              color={"default"}
              colorVariant={"light"}
              variant={"body2"}
              mb={"0"}
            >
              #Pix{rows.employee_code}
            </Typography>
          </Box>
        </Flex>
      </>
    ),
  },
  { key: "department", label: "Department", align: "left", isVisible: true },
  { key: "designation", label: "Designation", align: "left", isVisible: true },
  { key: "workhr", label: "Working Hour", align: "center", isVisible: true },
  { key: "overtime", label: "Over Time Hr", align: "center", isVisible: true },
];

export const rows = [
  {
    slNo: 1,
    name: "Arjun Sharma",
    employee_code: "002",
    department:"Management",
    designation:"CEO",
    workhr:10,
    overtime:2,
  },
];


