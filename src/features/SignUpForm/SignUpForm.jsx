import Box from "@mui/material/Box";
import Header from "./Header/Header";
import Body from "./Body/Body";
import Footer from "./Footer/Footer";

export default function SignUpForm() {
  return (
    <Box
      sx={{
        width: { xs: "95%", sm: "500px" },
        backgroundColor: "white",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        color: "black",
        px: { xs: "16px", sm: "32px" },
        py: "16px",
        gap: "8px",
      }}>
      <Header />
      <Body />
      <Footer />
    </Box>
  );
}
