import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";

export default function ImageManagement() {
  const images = [
    {
      id: 1,
      fileName: "image1.jpg",
      uploadedBy: "Trần Văn A",
      uploadedDate: "2022-01-01",
      status: true,
      riskLevel: "Rủi ro thấp",
      confidence: "99.9%",
      detailedAnalysis: "Không phát hiện dấu hiệu bệnh lý",
    },
    {
      id: 2,
      fileName: "image2.jpg",
      uploadedBy: "Nguyễn Tí Hon",
      uploadedDate: "2022-01-01",
      status: true,
      riskLevel: "Rủi ro thấp",
      confidence: "99.9%",
      detailedAnalysis: "Không phát hiện dấu hiệu bệnh lý",
    },
    {
      id: 3,
      fileName: "image3.jpg",
      uploadedBy: "Trần Thị C",
      uploadedDate: "2022-01-01",
      status: false,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Quản lý hình ảnh</title>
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
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(auto-fit, minmax(300px, 1fr))",
            },
            gap: "24px",
          }}
        >
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgb(83, 82, 237)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng số hình ảnh
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(7, 150, 33, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Đã phân tích
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(222, 100, 8, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Đang xử lý
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(190, 5, 104, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Lỗi
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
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
              Quản lý ảnh
            </Typography>
            <TextField
              id="search-task"
              placeholder="Tìm kiếm theo ID ảnh"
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
                  width: { xs: "30px", sm: "40px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                ID
              </Typography>
              <Typography
                sx={{
                  width: { xs: "150px", sm: "180px" },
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
                Người tải lên
              </Typography>
              <Typography
                sx={{
                  width: { xs: "100px", sm: "180px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Ngày tải lên
              </Typography>
              <Typography
                sx={{
                  width: { xs: "90px", sm: "150px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Trạng thái
              </Typography>
              <Typography
                sx={{
                  width: { xs: "70px", sm: "120px" },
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
      </Box>
    </>
  );
}
