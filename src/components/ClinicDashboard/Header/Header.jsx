import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import DonutLargeOutlinedIcon from "@mui/icons-material/DonutLargeOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import Avatar from "@mui/material/Avatar";

export default function Header() {
  const { logout } = useContext(AuthContext);
  return (
    <Box
      sx={{
        height: "80px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        backgroundColor: "white",
        display: "flex",
        justifyContent: "space-between",
        px: "24px",
        borderBottom: "2px solid #e0e0e0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <DonutLargeOutlinedIcon
          sx={{
            width: "32px",
            height: "32px",
            color: "black",
          }}
        />
        <Typography
          variant="h6"
          sx={{
            display: { xs: "none", sm: "block" },
            color: "black",
            fontWeight: "bold",
          }}
        >
          Bảng điều khiển phòng khám 🏥
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <ButtonBase
          sx={{
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
            },
          }}
        >
          <NotificationsNoneOutlinedIcon
            sx={{
              width: "32px",
              height: "32px",
              color: "black",
            }}
          />
        </ButtonBase>
        <ButtonBase
          sx={{
            cursor: "pointer",
          }}
        >
          <Avatar
            sx={{
              width: "32px",
              height: "32px",
            }}
          >
            H
          </Avatar>
        </ButtonBase>
        <Button
          onClick={logout}
          variant="contained"
          sx={{
            width: { xs: "95px", sm: "110px" },
            height: "40px",
            color: "white",
            backgroundColor: "#e22626",
            borderRadius: "8px",
            fontSize: { xs: "13px", sm: "16px" },
            fontWeight: "bold",
          }}
        >
          Đăng xuất
        </Button>
      </Box>
    </Box>
  );
}
