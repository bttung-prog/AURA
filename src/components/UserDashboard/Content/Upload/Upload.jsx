import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import Button from "@mui/material/Button";

export default function Upload() {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: "24px",
        gap: "8px",
      }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}>
        <Typography
          variant="h5"
          sx={{
            color: "black",
            fontWeight: "bold",
            fontSize: { xs: "15px", sm: "24px" },
          }}>
          Chào mừng bạn đến với hệ thống phân tích võng mạc
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: "black",
            fontSize: { xs: "13px", sm: "16px" },
          }}>
          Vui lòng tải lên ảnh võng mạc để bắt đầu phân tích từ AI
        </Typography>
      </Box>
      <Box
        sx={{
          width: "100%",
          flex: 1,
          display: "flex",
          justifyContent: "center",
        }}>
        <Box
          sx={{
            width: { xs: "100%", sm: "900px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            border: "1px dashed black",
            borderRadius: "16px",
            gap: "16px",
          }}>
          <CloudUploadOutlinedIcon
            sx={{
              width: { xs: "48px", sm: "64px" },
              height: { xs: "48px", sm: "64px" },
              color: "black",
            }}
          />
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "20px" },
              fontWeight: "bold",
            }}>
            Kéo thả ảnh vào đây hoặc
          </Typography>
          <Button
            variant="contained"
            component="label"
            sx={{
              backgroundColor: "rgb(83, 82, 237)",
              color: "#FFFFFF",
              fontWeight: "bold",
            }}>
            Chọn tệp
            <input type="file" hidden accept="image/*" />
          </Button>
          <Typography
            sx={{
              color: "gray",
              fontSize: { xs: "12px", sm: "14px" },
            }}>
            Hỗ trợ ảnh có định dạng JPG, PNG (tối đa 10MB)
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
