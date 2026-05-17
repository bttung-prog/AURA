import Box from "@mui/material/Box";
import Header from "./Header/Header";
import Body from "./Body/Body";
import Footer from "./Footer/Footer";

export default function SignUpForm() {
  return (
    <Box
      sx={{
        animation: "floatInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "@keyframes floatInUp": {
          "0%": {
            opacity: 0,
            transform: "translateY(30px) scale(0.96)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0) scale(1)",
          },
        },
      }}>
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
    </Box>
  );
}
