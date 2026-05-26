import { Routes, Route, Navigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";
import AccountManagement from "./AccountManagement/AccountManagement";
import Packages from "./Packages/Packages";
import Verification from "./Verification/Verification";
import ImageManagement from "./ImageManagement/ImageManagement";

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
        <Route path="account-management" element={<AccountManagement />} />
        <Route path="packages" element={<Packages />} />
        <Route path="verification" element={<Verification />} />
        <Route path="image-management" element={<ImageManagement />} />
      </Routes>
    </Box>
  );
}
