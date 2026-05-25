import Box from "@mui/material/Box";
import Header from "../components/AdminDashboard/Header/Header";
import Navbar from "../components/AdminDashboard/Navbar/Navbar";
import Content from "../components/AdminDashboard/Content/Content";

export default function Admin() {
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
