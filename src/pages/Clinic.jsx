import Box from "@mui/material/Box";
import Header from "../components/ClinicDashboard/Header/Header";
import Navbar from "../components/ClinicDashboard/Navbar/Navbar";
import Content from "../components/ClinicDashboard/Content/Content";

export default function Clinic() {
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
