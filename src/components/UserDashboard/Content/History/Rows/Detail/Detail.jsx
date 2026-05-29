import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Detail({ row, setSelectedRow }) {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        bgcolor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "1000px" },
          height: "550px",
          display: "flex",
          flexDirection: "column",
          bgcolor: "rgb(255, 255, 250)",
          boxShadow: "24px",
          gap: "16px",
          p: "24px",
          borderRadius: "16px",
          overflow: "hidden",
          overflowY: "auto",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 1000,
            backgroundColor: "rgb(255, 255, 250)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Chi tiết phân tích
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setSelectedRow(null)}
            sx={{
              color: "black",
              border: "0.5px solid #e0e0e0",
              fontSize: "16px",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#e0e0e0",
              },
            }}
          >
            Đóng
          </Button>
        </Box>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: "8px",
          }}
        >
          {/* Image */}
          <Box
            sx={{
              width: { xs: "100%", sm: "45%" },
              height: { xs: "50%", sm: "100%" },
              borderRadius: "8px",
              backgroundColor: "rgb(255, 255, 250)",
              border: "1px solid #eee",
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              p: "16px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "13px", sm: "16px" },
                mb: "8px",
              }}
            >
              Ảnh gốc
            </Typography>
            <Box
              component="img"
              src={`http://localhost:5000${row.imagePath}`}
              alt="Ảnh võng mạc"
              sx={{
                width: "100%",
                flex: 1,
                objectFit: "contain",
                borderRadius: "4px",
              }}
            />
          </Box>
          {/* Result */}
          <Box
            sx={{
              width: { xs: "100%", sm: "45%" },
              height: { xs: "50%", sm: "100%" },
              display: "flex",
              flexDirection: "column",
              borderRadius: "8px",
              backgroundColor: "rgb(255, 255, 250)",
              border: "1px solid #eee",
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              gap: "8px",
              p: "16px",
              overflowY: "auto",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "13px", sm: "16px" },
                fontWeight: "bold",
              }}
            >
              Kết quả phân tích AI
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "rgb(245, 246, 250)",
                p: "12px",
                borderRadius: "8px",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "16px" },
                }}
              >
                Tình trạng:
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "16px" },
                  color: row.status ? "rgb(13, 148, 13)" : "rgb(240, 147, 43)",
                }}
              >
                {row.status ? "✓ Đã phân tích" : "⏳ Chưa phân tích"}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                backgroundColor: "rgb(245, 246, 250)",
                p: "12px",
                borderRadius: "8px",
                gap: "8px",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "bold",
                }}
              >
                Chi tiết:
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Phòng khám: {row.clinicName}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Tên tệp: {row.fileName}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Loại tệp: {row.fileType}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Kích thước tệp: {row.fileSize}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Ngày tải: {row.uploadTime}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Mô tả: {row.description}
              </Typography>
              <Typography sx={{ fontSize: { xs: "13px", sm: "16px" } }}>
                Mức độ rủi ro: {row.riskLevel}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "16px",
              }}
            >
              <Button
                variant="contained"
                sx={{
                  height: { xs: "40px", sm: "auto" },
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "medium",
                  backgroundColor: "rgb(83, 82, 237)",
                  "&:hover": {
                    backgroundColor: "rgb(72, 52, 212)",
                  },
                }}
              >
                📄 Tải xuống PDF
              </Button>
              <Button
                variant="contained"
                sx={{
                  height: { xs: "40px", sm: "auto" },
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "medium",
                  backgroundColor: "rgb(83, 82, 237)",
                  "&:hover": {
                    backgroundColor: "rgb(72, 52, 212)",
                  },
                }}
              >
                🗨️ Tư vấn với bác sĩ
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
