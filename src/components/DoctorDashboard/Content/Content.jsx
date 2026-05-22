import { Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";
import Patient from "./Patient/Patient";
import MedicalRecord from "./MedicalRecord/MedicalRecord";

export default function Content() {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Routes>
        <Route path="statistics" element={<Statistic />} />
        <Route path="patients" element={<Patient />} />
        <Route path="medical-records" element={<MedicalRecord />} />
      </Routes>
    </Box>
  );
}
