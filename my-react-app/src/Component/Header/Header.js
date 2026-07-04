import { CaretDownFilled, StarFilled } from "@ant-design/icons"
import { Checklist, KeyboardArrowDown, PushPin } from "@mui/icons-material"
import { Avatar, Box, Button, ButtonGroup, Grid, IconButton, Typography } from "@mui/material"

const Header=() => {
  return (
    <div>
        <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 3,
          pt:2,
          height:"50px"
        }}
      >
        {/* Left */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "#14b8a6" }}>
            <StarFilled /> 
          </Avatar>

          <Box>
            <Grid variant="caption" color="text.secondary">
              Leads
            </Grid>

            <Button
              endIcon={<CaretDownFilled style={{fontSize:"14px"}} />}
              sx={{
                textTransform: "none",
                fontSize: 18,
                fontWeight: 600,
                color: "#111",
                pl: 0,
              }}
            >
              Recently Viewed 
            </Button>
             <IconButton sx={{marginLeft:"10px", padding:"2px 3px",textAlign:"center", color:"#9e51dd", border:"1.4px solid #00000054", borderRadius:"5px"}}>
            <PushPin sx={{fontSize:"16px"}} />
          </IconButton>
          </Box>

         
        </Box>

        {/* Right Buttons */}
      <ButtonGroup
  variant="outlined"
  size="small"
    sx={{
    "& .MuiButtonGroup-grouped": {
      border: "1px solid black"
    },
    "& .MuiButton-root": {
      textTransform: "none",
      px: 2
    }
  }}


>
  <Button sx={{color:"#ba7fea"}}>New</Button>
  <Button sx={{color:"#ba7fea"}}>Import</Button>
  <Button sx={{color:"#ba7fea"}}>Change Status</Button>
  <Button sx={{color:"#ba7fea"}}>Change Owner</Button>
  <Button sx={{color:"#ba7fea"}}>Send Email</Button>
</ButtonGroup>
      </Box>
        </div>
    )
}
export default Header