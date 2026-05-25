import { Routes, Route, Navigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";
import AccountManagement from "./AccountManagement/AccountManagement";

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
      </Routes>
    </Box>
  );
}
