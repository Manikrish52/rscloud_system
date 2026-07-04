import { Checklist } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

const Footer = () => {
    return (<div>
        <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          p: 2,
          borderTop: "1px solid #e5e7eb"
        }}
      >
        <Checklist fontSize="small" />
        <Typography
         variant="body2">To Do List</Typography>
      </Box>
    </div>)
}
export default Footer;