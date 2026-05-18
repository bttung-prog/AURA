import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Navbar() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upload");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Box
      sx={{
        height: "50px",
        display: "flex",
        alignItems: "center",
        borderBottom: "2px solid #e0e0e0",
        px: "24px",
        gap: "32px",
      }}>
      <Box
        onClick={() => {
          handleTabClick("upload");
          navigate("/user/upload");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          borderBottom:
            activeTab === "upload" ? "2px solid rgb(5, 139, 222)" : "none",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "upload" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          📤 Tải ảnh
        </Typography>
      </Box>
      <Box
        onClick={() => {
          handleTabClick("history");
          navigate("/user/history");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          borderBottom:
            activeTab === "history" ? "2px solid rgb(5, 139, 222)" : "none",
          cursor: "pointer",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "history" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          📋 Lịch sử
        </Typography>
      </Box>
      <Box
        onClick={() => {
          handleTabClick("clinic");
          navigate("/user/clinic");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          borderBottom:
            activeTab === "clinic" ? "2px solid rgb(5, 139, 222)" : "none",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "clinic" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          🏥 Phòng khám
        </Typography>
      </Box>
      <Box
        onClick={() => {
          handleTabClick("chat");
          navigate("/user/chat");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          borderBottom:
            activeTab === "chat" ? "2px solid rgb(5, 139, 222)" : "none",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "chat" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          💬 Chat bác sĩ
        </Typography>
      </Box>
      <Box
        onClick={() => {
          handleTabClick("service");
          navigate("/user/service");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          borderBottom:
            activeTab === "service" ? "2px solid rgb(5, 139, 222)" : "none",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "service" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          💳 Dịch vụ
        </Typography>
      </Box>
      <Box
        onClick={() => {
          handleTabClick("profile");
          navigate("/user/profile");
        }}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          borderBottom:
            activeTab === "profile" ? "2px solid rgb(5, 139, 222)" : "none",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        }}>
        <Typography
          sx={{
            color: activeTab === "profile" ? "rgb(5, 139, 222)" : "black",
            fontSize: "16px",
            fontWeight: "bold",
          }}>
          👤 Hồ sơ
        </Typography>
      </Box>
    </Box>
  );
}
