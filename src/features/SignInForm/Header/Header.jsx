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
      }}>
      <Typography
        variant="h1"
        fontWeight="bold"
        sx={{
          fontSize: { xs: "24px", sm: "32px" },
        }}>
        Đăng Nhập
      </Typography>
      <Typography sx={{ fontSize: AuthFontSize }}>
        Quản lý sức khỏe võng mạc của bạn
      </Typography>
    </Box>
  );
}
