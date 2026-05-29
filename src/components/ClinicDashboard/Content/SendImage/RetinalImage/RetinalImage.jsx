import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Detail from "./Detail/Detail";

export default function RetinalImage({ retinalImage }) {
  const [selectedRecord, setSelectedRecord] = useState(null);

  return (
    <>
      <Box
        sx={{
          width: "280px",
          display: "flex",
          flexDirection: "column",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid #E5E7EB",
          backgroundColor: "white",
        }}
      >
        <Box
          sx={{
            height: "192px",
            backgroundColor: "#F3F4F6",
            backgroundImage: `url(http://localhost:5000${retinalImage.imagePath})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {!retinalImage.imagePath && "🖼️"}
        </Box>
        {/* Content */}
        <Box
          sx={{
            p: 3,
          }}
        >
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#1F2937",
              mb: 1,
            }}
          >
            Phân tích võng mạc
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              color: "#6B7280",
              mb: 1.5,
            }}
          >
            Bệnh nhân: {retinalImage.patientName}
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              color: "#6B7280",
              mb: 1.5,
            }}
          >
            Kích thước: {retinalImage.imageSize}
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              color: "#6B7280",
              mb: 3,
            }}
          >
            Ngày tải: {retinalImage.uploadDate}
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: "8px",
            }}
          >
            <Button
              variant="contained"
              disabled={retinalImage.sent}
              size="medium"
              sx={{
                backgroundColor: retinalImage.sent
                  ? "#9CA3AF"
                  : "rgb(83, 82, 237)",
                "&:disabled": {
                  backgroundColor: "#9CA3AF",
                  color: "white",
                  opacity: 1,
                  pointerEvents: "auto",
                  cursor: "not-allowed",
                },
              }}
            >
              {retinalImage.sent ? "✅ Đã gửi" : "📤 Gửi ảnh"}
            </Button>
            <Button
              onClick={() => setSelectedRecord(retinalImage)}
              variant="outlined"
              sx={{
                color: "black",
                border: "0.5px solid #e0e0e0",
                "&:hover": {
                  backgroundColor: "#e0e0e0",
                },
              }}
            >
              👁️ Xem ảnh
            </Button>
          </Box>
        </Box>
      </Box>
      {selectedRecord && (
        <Detail record={selectedRecord} setSelectedRecord={setSelectedRecord} />
      )}
    </>
  );
}
