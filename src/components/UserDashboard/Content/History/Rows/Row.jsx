import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import Detail from "./Detail/Detail";

export default function Row({ status }) {
  const [selectedRow, setSelectedRow] = useState(null);

  const rows = [
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2026-05-01 08:30",
      status: false,
      riskLevel: "Thấp",
      description: "Chưa phát hiện dấu hiệu bất thường",
      action: "Xem chi tiết",
    },
    {
      fileName: "Kiểm tra đáy mắt",
      fileType: "PNG",
      fileSize: "2.4MB",
      uploadTime: "2026-05-02 14:15",
      status: true,
      riskLevel: "Cao",
      description: "Có dấu hiệu tổn thương võng mạc",
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích mắt trái",
      fileType: "JPEG",
      fileSize: "850KB",
      uploadTime: "2026-05-03 09:12",
      status: false,
      riskLevel: "Trung bình",
      description: "Ảnh mờ nhẹ, cần kiểm tra lại",
      action: "Xem chi tiết",
    },
    {
      fileName: "Quét võng mạc bệnh nhân A",
      fileType: "JPG",
      fileSize: "3.1MB",
      uploadTime: "2026-05-04 17:45",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện vùng xuất huyết nhỏ",
      action: "Xem chi tiết",
    },
    {
      fileName: "Kiểm tra thị lực",
      fileType: "PNG",
      fileSize: "1.7MB",
      uploadTime: "2026-05-05 11:05",
      status: false,
      riskLevel: "Thấp",
      description: "Không phát hiện bất thường",
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc mắt phải",
      fileType: "JPEG",
      fileSize: "4.6MB",
      uploadTime: "2026-05-06 19:20",
      status: true,
      riskLevel: "Trung bình",
      description: "Có dấu hiệu mạch máu giãn nhẹ",
      action: "Xem chi tiết",
    },
    {
      fileName: "Ảnh đáy mắt",
      fileType: "JPG",
      fileSize: "920KB",
      uploadTime: "2026-05-07 07:50",
      status: false,
      riskLevel: "Thấp",
      description: "Ảnh đủ điều kiện phân tích",
      action: "Xem chi tiết",
    },
    {
      fileName: "Kiểm tra võng mạc định kỳ",
      fileType: "PNG",
      fileSize: "5.2MB",
      uploadTime: "2026-05-08 13:40",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện nguy cơ tiểu đường võng mạc",
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích mắt tổng quát",
      fileType: "JPEG",
      fileSize: "2MB",
      uploadTime: "2026-05-09 10:10",
      status: false,
      riskLevel: "Trung bình",
      description: "Cần chụp lại để tăng độ chính xác",
      action: "Xem chi tiết",
    },
    {
      fileName: "Quét mắt AI",
      fileType: "JPG",
      fileSize: "6.8MB",
      uploadTime: "2026-05-10 16:55",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện nhiều vùng bất thường",
      action: "Xem chi tiết",
    },
  ];

  const filteredRows = rows.filter((row) => {
    if (status === "Tất cả") return true;
    else if (status === "Chưa phân tích") return !row.status;
    else if (status === "Đã phân tích") return row.status;
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {filteredRows.map((row, index) => (
        <Box
          key={index}
          sx={{
            height: "55px",
            display: "flex",
            alignItems: "center",
            border: "0.5px solid #e0e0e0",
            px: "24px",
            "&:hover": {
              backgroundColor: "rgb(245, 246, 250)",
            },
          }}
        >
          <Typography
            sx={{
              width: { xs: "50px", sm: "100px", md: "210px" },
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
              width: { xs: "30px", sm: "60px", md: "120px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {row.fileType}
          </Typography>
          <Typography
            sx={{
              width: { xs: "30px", sm: "60px", md: "120px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {row.fileSize}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "120px", md: "235px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
              color: row.status ? "rgb(13, 148, 13)" : "rgb(240, 147, 43)",
            }}
          >
            {row.status ? "✓ Đã phân tích" : "⏳ Chưa phân tích"}
          </Typography>
          <Typography
            sx={{
              width: { xs: "50px", sm: "100px", md: "190px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {row.uploadTime}
          </Typography>
          <Typography
            onClick={() => setSelectedRow(row)}
            sx={{
              width: { xs: "40px", sm: "80px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "rgb(83, 82, 237)",
              "&:hover": {
                color: "rgb(72, 52, 212)",
                cursor: "pointer",
              },
            }}
          >
            {row.action}
          </Typography>
        </Box>
      ))}
      {selectedRow && (
        <Detail row={selectedRow} setSelectedRow={setSelectedRow} />
      )}
    </Box>
  );
}
