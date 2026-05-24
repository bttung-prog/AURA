import { Routes, Route, Navigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";
import PatientList from "./PatientList/PatientList";
import MedicalRecord from "./MedicalRecord/MedicalRecord";
import Profile from "./Profile/Profile";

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
        <Route path="*" element={<Navigate to="statistics" replace />} />
        <Route path="statistics" element={<Statistic />} />
        <Route path="patient-list" element={<PatientList />} />
        <Route path="medical-records" element={<MedicalRecord />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </Box>
  );
}
