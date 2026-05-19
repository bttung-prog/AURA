import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Rows({ status }) {
  const rows = [
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: false,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: true,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: false,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: true,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: false,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: true,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: false,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: true,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: false,
      action: "Xem chi tiết",
    },
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2022-01-01",
      status: true,
      action: "Xem chi tiết",
    },
  ];

  const filteredRows = rows.filter((row) => {
    if (status === "Tất cả") return true;
    if (status === "Chưa phân tích") return !row.status;
    if (status === "Đã phân tích") return row.status;
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}>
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
          }}>
          <Typography
            sx={{
              width: { xs: "50px", sm: "210px" },
              fontSize: { xs: "12px", sm: "16px" },
            }}>
            {row.fileName}
          </Typography>
          <Typography
            sx={{
              width: { xs: "30px", sm: "120px" },
              fontSize: { xs: "12px", sm: "16px" },
            }}>
            {row.fileType}
          </Typography>
          <Typography
            sx={{
              width: { xs: "30px", sm: "120px" },
              fontSize: { xs: "12px", sm: "16px" },
            }}>
            {row.fileSize}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "235px" },
              fontSize: { xs: "12px", sm: "16px" },
              borderRadius: "24px",
              color: row.status ? "rgb(13, 148, 13)" : "rgb(240, 147, 43)",
            }}>
            {row.status ? "✓ Đã phân tích" : "⏳ Chưa phân tích"}
          </Typography>
          <Typography
            sx={{
              width: { xs: "50px", sm: "190px" },
              fontSize: { xs: "12px", sm: "16px" },
            }}>
            {row.uploadTime}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", sm: "150px" },
              fontSize: { xs: "12px", sm: "16px" },
              color: "rgb(83, 82, 237)",
              "&:hover": {
                color: "rgb(72, 52, 212)",
                cursor: "pointer",
              },
            }}>
            {row.action}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
