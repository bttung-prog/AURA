import { Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Upload from "./Upload/Upload";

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
      </Routes>
    </Box>
  );
}
