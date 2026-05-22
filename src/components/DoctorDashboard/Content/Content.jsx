import { Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Statistic from "./Statistic/Statistic";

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
        <Route path="statistic" element={<Statistic />} />
      </Routes>
    </Box>
  );
}
