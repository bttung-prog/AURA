import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row({ image }) {
  const [selectedImage, setSelectedImage] = useState(null);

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
            width: { xs: "30px", md: "40px" },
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
            width: { xs: "150px", md: "180px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {image.fileName}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {image.uploadedBy}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", md: "180px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {image.uploadedDate}
        </Typography>
        <Typography
          sx={{
            width: { xs: "90px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: image.status ? "green" : "#daa90aff",
          }}
        >
          {image.status ? "Đã xử lý" : "Chưa xử lý"}
        </Typography>
        <Typography
          onClick={() => setSelectedImage(image)}
          sx={{
            width: { xs: "70px", md: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: "rgb(83, 82, 237)",
            "&:hover": {
              color: "rgb(72, 52, 212)",
              cursor: "pointer",
            },
          }}
        >
          Chi tiết
        </Typography>
      </Box>
      {selectedImage && (
        <Detail image={selectedImage} setSelectedImage={setSelectedImage} />
      )}
    </>
  );
}
