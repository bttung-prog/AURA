import { Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Upload from "./Upload/Upload";
import History from "./History/History";
import Clinic from "./Clinic/Clinic";

export default function Content() {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}>
      <Routes>
        <Route path="upload" element={<Upload />} />
        <Route path="history" element={<History />} />
        <Route path="clinic" element={<Clinic />} />
      </Routes>
    </Box>
  );
}
