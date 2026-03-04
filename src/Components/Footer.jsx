import { AppBar, Box, Typography } from "@mui/material";

function Footer() {
  return (
    <AppBar
      component="footer"
      sx={{
        py: 2,
        px: 2,
        textAlign: "center",
        bgcolor: "primary.main",
        color: "white",
        position: "relative",
        bottom: 0,
        width: "100%",
       bgcolor: "white"
      }}
    >   
     <Typography variant="body2" sx={{color:"black"}}>
        © {new Date().getFullYear()} Snapzo | All Rights Reserved
      </Typography>
    </AppBar>
  );
}

export default Footer;
