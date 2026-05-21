import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";

export default function Footer() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "4px",
      }}
    >
      <Typography sx={{ fontSize: AuthFontSize }}>Đã có tài khoản?</Typography>
      <Link to="/sign-in">
        <Typography
          sx={{
            fontSize: AuthFontSize,
            color: "rgb(58, 226, 240)",
            cursor: "pointer",
            "&:hover": {
              textDecoration: "underline",
              color: "rgb(163, 232, 237)",
            },
            transition: "color 0.2s",
          }}
        >
          Đăng nhập
        </Typography>
      </Link>
    </Box>
  );
}
