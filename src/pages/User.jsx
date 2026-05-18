import Box from "@mui/material/Box";
import Header from "../components/UserDashboard/Header/Header";
import Navbar from "../components/UserDashboard/Navbar/Navbar";

export default function User() {
  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
      }}>
      <Header />
      <Navbar />
    </Box>
  );
}
