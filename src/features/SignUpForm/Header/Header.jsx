import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";

export default function Header() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
      }}
    >
      <Typography
        variant="h1"
        fontWeight="bold"
        sx={{
          color: "rgb(58, 226, 240)",
          fontSize: { xs: "24px", sm: "32px" },
        }}
      >
        Đăng Ký Tài Khoản
      </Typography>
      <Typography sx={{ color: "rgb(163, 232, 237)", fontSize: AuthFontSize }}>
        Tạo tài khoản để bắt đầu sử dụng
      </Typography>
    </Box>
  );
}
