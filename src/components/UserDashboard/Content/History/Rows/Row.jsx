import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import Detail from "./Detail/Detail";

export default function Row({ row }) {
  const [selectedRow, setSelectedRow] = useState(null);

  return (
    <>
      <Box
        sx={{
          height: "55px",
          display: "flex",
          alignItems: "center",
          border: "0.5px solid #e0e0e0",
          px: { xs: "4px", sm: "24px" },
          "&:hover": {
            backgroundColor: "rgb(245, 246, 250)",
          },
        }}
      >
        <Typography
          sx={{
            width: { xs: "120px", sm: "210px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {row.fileName}
        </Typography>
        <Typography
          sx={{
            width: { xs: "60px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {row.fileType}
        </Typography>
        <Typography
          sx={{
            width: { xs: "70px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {row.fileSize}
        </Typography>
        <Typography
          sx={{
            width: { xs: "120px", sm: "235px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            borderRadius: "24px",
            color: row.status ? "rgb(13, 148, 13)" : "rgb(240, 147, 43)",
          }}
        >
          {row.status ? "✓ Đã phân tích" : "⏳ Chưa phân tích"}
        </Typography>
        <Typography
          sx={{
            width: { xs: "120px", sm: "190px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {row.uploadTime}
        </Typography>
        <Typography
          onClick={() => setSelectedRow(row)}
          sx={{
            width: { xs: "70px", sm: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: "rgb(83, 82, 237)",
            "&:hover": {
              color: "rgb(72, 52, 212)",
              cursor: "pointer",
            },
          }}
        >
          Xem chi tiết
        </Typography>
      </Box>
      {selectedRow && (
        <Detail row={selectedRow} setSelectedRow={setSelectedRow} />
      )}
    </>
  );
}
