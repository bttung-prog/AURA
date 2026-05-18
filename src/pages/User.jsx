import Box from "@mui/material/Box";
import Header from "../components/UserDashboard/Header/Header";
import Navbar from "../components/UserDashboard/Navbar/Navbar";
import Content from "../components/UserDashboard/Content/Content";

export default function User() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
      }}>
      <Header />
      <Navbar />
      <Content />
    </Box>
  );
}
