import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "4px",
      }}>
      <Typography sx={{ fontSize: AuthFontSize }}>
        Chưa có tài khoản?
      </Typography>
      <Typography
        onClick={() => navigate("/sign-up")}
        sx={{
          fontSize: AuthFontSize,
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
