import { Apps, Edit, FilterList, Refresh, Search, Settings, Sort, UndoOutlined } from "@mui/icons-material";
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { Box, IconButton, InputAdornment, TextField, Typography } from "@mui/material";
import { PieChartFilled  } from "@ant-design/icons";

const Toolbar = ({ LEADS_DATA }) => {
    return(
        <div>
             <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 3,
          pb:1,
          borderBottom: "1px solid #e5e7eb"
        }}
      >
        <Typography variant="body2" color="text.secondary">
          {LEADS_DATA.length} items • Updated a few seconds ago
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Search this list..."
            sx={{ width: 250 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              )
            }}
          />

          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><Settings /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><Apps /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><Refresh /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><SwapVertIcon /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><Edit /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><PieChartFilled style={{color:"#80808078"}} /></IconButton>
          <IconButton sx={{width:"50px", height:"20px",padding:"18px 0px", border:"1.4px solid #00000054", borderRadius:"5px"}}><FilterAltIcon sx={{color:"#80808078"}} /></IconButton>
        </Box>
      </Box>
        </div>
    )
}
export default Toolbar;