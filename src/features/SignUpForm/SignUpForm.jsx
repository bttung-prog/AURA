import Box from "@mui/material/Box";
import Header from "./Header/Header";
import Body from "./Body/Body";
import Footer from "./Footer/Footer";

export default function SignUpForm() {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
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
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "500px" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",

          backgroundColor: "rgba(10, 25, 41, 0.7)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(58, 226, 240, 0.25)",
          boxShadow: "0 0 20px 0 rgba(58, 226, 240, 0.2)",
          borderRadius: "16px",

          color: "white",
          px: { xs: "16px", sm: "32px" },
          py: "16px",
          gap: "8px",
        }}
      >
        <Header />
        <Body />
        <Footer />
      </Box>
    </Box>
  );
}
