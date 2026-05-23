import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";

export default function Navbar() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("statistics");
  const [openDrawer, setOpenDrawer] = useState(false);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const menuItems = [
    {
      label: "📊 Thống kê",
      value: "statistics",
      path: "/clinic/statistics",
    },
    {
      label: "🧑‍⚕️ Bác sĩ",
      value: "doctors",
      path: "/clinic/doctor-management",
    },
    {
      label: "👥 Bệnh nhân",
      value: "patients",
      path: "/clinic/patient-management",
    },
    {
      label: "🖼️ Gửi ảnh",
      value: "send-image",
      path: "/clinic/send-image",
    },
    {
      label: "📋 Báo cáo bệnh án",
      value: "patient-reports",
      path: "/clinic/patient-reports",
    },
    {
      label: "📈 Thống kê rủi ro",
      value: "risk-statistic",
      path: "/clinic/risk-statistic",
    },
    {
      label: "💾 Xuất báo cáo",
      value: "export-reports",
      path: "/clinic/export-reports",
    },
    {
      label: "🔍 Theo dõi ảnh",
      value: "track-images",
      path: "/clinic/track-images",
    },
    {
      label: "ℹ️ Thông tin",
      value: "clinic-info",
      path: "/clinic/clinic-info",
    },
  ];

  return (
    <>
      <Box
        sx={{
          height: "50px",
          position: "sticky",
          top: "80px",
          display: "flex",
          alignItems: "center",
          borderBottom: "2px solid #e0e0e0",
          px: "24px",
          zIndex: 1000,
          backgroundColor: "white",
        }}
      >
        {/* desktop */}
        <Box
          sx={{
            height: "100%",
            display: { xs: "none", md: "flex" },
            gap: "24px",
          }}
        >
          {menuItems.map((item) => (
            <Box
              key={item.value}
              onClick={() => {
                handleTabClick(item.value);
                navigate(item.path);
              }}
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                borderBottom:
                  activeTab === item.value
                    ? "2px solid rgb(5, 139, 222)"
                    : "none",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                },
              }}
            >
              <Typography
                sx={{
                  color:
                    activeTab === item.value ? "rgb(5, 139, 222)" : "black",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
        {/* mobile */}
        <Box
          sx={{
            height: "100%",
            display: { xs: "flex", md: "none" },
            alignItems: "center",
          }}
        >
          <IconButton onClick={() => setOpenDrawer(true)}>
            <MenuIcon
              sx={{
                width: "32px",
                height: "32px",
                color: "black",
              }}
            />
          </IconButton>
        </Box>
      </Box>

      <Drawer
        anchor="left"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: "200px",
            backgroundColor: "white",
            gap: "20px",
            px: "12px",
          },
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            height: "60px",
            color: "black",
            fontSize: "18px",
            fontWeight: "bold",
            mt: "8px",
          }}
        >
          Quản lý Sức khỏe Võng mạc
        </Typography>
        {menuItems.map((item) => (
          <Box
            key={item.value}
            onClick={() => {
              handleTabClick(item.value);
              navigate(item.path);
              setOpenDrawer(false);
            }}
            sx={{
              height: "50px",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              borderBottom:
                activeTab === item.value
                  ? "2px solid rgb(5, 139, 222)"
                  : "none",
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            <Typography
              sx={{
                color: activeTab === item.value ? "rgb(5, 139, 222)" : "black",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Drawer>
    </>
  );
}
