import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";

export default function TrackImage() {
  const images = [
    {
      id: "#HA001",
      fileName: "Phân tích võng mạc",
      patientName: "Nguyễn Văn A",
      uploadDate: "24/3/2026",
      createDate: "24/5/2026",
      status: true,
      riskLevel: "Cao",
      confidence: "95.0%",
      detailedAnalysis:
        "Có dấu hiệu phù nề võng mạc. Cần theo dõi thêm để đánh giá tình trạng.",
    },
    {
      id: "#HA002",
      fileName: "Phân tích võng mạc",
      patientName: "Trần Thị B",
      uploadDate: "24/3/2026",
      createDate: "24/5/2026",
      status: true,
      riskLevel: "Thấp",
      confidence: "90.0%",
      detailedAnalysis:
        "Có dấu hiệu phù nề võng mạc. Cần theo dõi thêm để đánh giá tình trạng.",
    },
    {
      id: "#HA003",
      fileName: "Phân tích võng mạc",
      patientName: "Trần Thị B",
      uploadDate: "24/3/2026",
      createDate: "24/5/2026",
      status: false,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Lịch sử phân tích ảnh</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "4px", sm: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: "8px", sm: "0px" },
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Lịch sử phân tích ảnh
          </Typography>
          <TextField
            id="search-task"
            placeholder="Tìm kiếm ID ảnh"
            variant="outlined"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{ pointerEvents: "none" }}
                  >
                    🔍
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                width: "240px",
                height: "36px",
                borderRadius: "16px",
                boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
                backgroundColor: "rgba(245, 246, 250, 0.5)",
                "& fieldset": {
                  borderColor: "gray",
                },

                "&:hover fieldset": {
                  borderColor: "black",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "black",
                },
              },

              "& input": {
                color: "black",
              },

              "& .MuiInputLabel-root": {
                color: "gray",
              },

              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "black",
              },
            }}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            overflowX: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "flex-start", sm: "center" },
            color: "black",
          }}
        >
          <Box
            sx={{
              height: "45px",
              display: "flex",
              alignItems: "center",
              border: "0.5px solid #e0e0e0",
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
              backgroundColor: "rgb(245, 246, 250)",
              color: "black",
              px: { xs: "4px", sm: "24px" },
            }}
          >
            <Typography
              sx={{
                width: { xs: "60px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              ID ảnh
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "170px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tên tệp
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Bệnh nhân
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày tải
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày gửi
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {images.map((image, index) => (
            <Row key={index} image={image} />
          ))}
        </Box>
      </Box>
    </>
  );
}
