import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row() {
  const [selectedImage, setSelectedImage] = useState(null);

  const imageList = [
    {
      id: "#HA001",
      fileName: "Phân tích võng mạc",
      patientName: "Nguyễn Văn A",
      uploadDate: "24/3/2026",
      createDate: "24/5/2026",
      status: true,
    },
    {
      id: "#HA002",
      fileName: "Phân tích võng mạc",
      patientName: "Trần Thị B",
      uploadDate: "24/3/2026",
      createDate: "24/5/2026",
      status: true,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {imageList.map((image, index) => (
        <Box
          key={index}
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
              width: { xs: "60px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {image.id}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", sm: "170px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {image.fileName}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {image.patientName}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {image.uploadDate}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {image.createDate}
          </Typography>
          <Box
            sx={{
              width: { xs: "90px", sm: "150px" },
              display: "flex",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                color: "white",
                backgroundColor: image.status === true ? "#10b981" : "#f59e0b",
                px: { xs: "4px", sm: "12px" },
                borderRadius: "24px",
              }}
            >
              {image.status ? "Đã xử lý" : "Đang xử lý"}
            </Typography>
          </Box>
          <Typography
            onClick={() => setSelectedImage(image)}
            sx={{
              width: { xs: "70px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "rgb(83, 82, 237)",
              "&:hover": {
                color: "rgb(72, 52, 212)",
                cursor: "pointer",
              },
            }}
          >
            👁️ Chi tiết
          </Typography>
        </Box>
      ))}
      {selectedImage && (
        <Detail image={selectedImage} setSelectedImage={setSelectedImage} />
      )}
    </Box>
  );
}
