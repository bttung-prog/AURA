import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Footer() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "4px",
      }}>
      <Typography sx={{ fontSize: { xs: "13px", sm: "15px" } }}>
        Chưa có tài khoản?
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: "13px", sm: "15px" },
          color: "#1871D0",
          cursor: "pointer",
          "&:hover": {
            textDecoration: "underline",
          },
          transition: "color 0.2s",
        }}>
        Đăng ký ngay
      </Typography>
    </Box>
  );
}
