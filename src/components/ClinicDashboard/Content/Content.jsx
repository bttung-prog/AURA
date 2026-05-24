import { Routes, Route, Navigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";
import DoctorManagement from "./DoctorManagement/DoctorManagement";
import PatientManagement from "./PatientManagement/PatientManagement";
import SendImage from "./SendImage/SendImage";
import RiskStatistic from "./RiskStatistic/RiskStatistic";
import ExportReport from "./ExportReport/ExportReport";
import PatientReport from "./PatientReport/PatientReport";
import TrackImage from "./TrackImage/TrackImage";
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
        <Route path="doctor-management" element={<DoctorManagement />} />
        <Route path="patient-management" element={<PatientManagement />} />
        <Route path="send-image" element={<SendImage />} />
        <Route path="risk-statistic" element={<RiskStatistic />} />
        <Route path="export-report" element={<ExportReport />} />
        <Route path="patient-report" element={<PatientReport />} />
        <Route path="track-image" element={<TrackImage />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </Box>
  );
}
