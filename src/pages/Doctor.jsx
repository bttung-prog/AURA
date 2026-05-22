import Box from "@mui/material/Box";
import Header from "../components/DoctorDashboard/Header/Header";
import Navbar from "../components/DoctorDashboard/Navbar/Navbar";
import Content from "../components/DoctorDashboard/Content/Content";

export default function Doctor() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
      }}
    >
      <Header />
      <Navbar />
      <Content />
    </Box>
  );
}
