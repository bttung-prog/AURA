import Box from "@mui/material/Box";
import Header from "./Header/Header";
import Body from "./Body/Body";
import Footer from "./Footer/Footer";

export default function SignInForm() {
  return (
    <Box
      sx={{
        width: { xs: "95%", sm: "400px" },
        backgroundColor: "white",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        color: "black",
        p: { xs: "16px", sm: "32px" },
        gap: "24px",
      }}>
      <Header />
      <Body />
      <Footer />
    </Box>
  );
}
