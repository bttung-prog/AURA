import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctorList = [
    {
      id: "#BS001",
      name: "Nguyễn Văn A",
      age: "25",
      gender: "Nam",
      phone: "0123456789",
      certification: "0123456789",
      experience: "Kinh nghiệm 1",
      status: true,
    },
    {
      id: "#BS002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      certification: "0123456789",
      experience: "Kinh nghiệm 2",
      status: false,
    },
    {
      id: "#BS003",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      certification: "0123456789",
      experience: "Kinh nghiệm 3",
      status: true,
    },
    {
      id: "#BS004",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      certification: "0123456789",
      experience: "Kinh nghiệm 4",
      status: false,
    },
    {
      id: "#BS005",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      certification: "0123456789",
      experience: "Kinh nghiệm 5",
      status: true,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {doctorList.map((doctor, index) => (
        <Box
          key={index}
          sx={{
            height: "55px",
            display: "flex",
            alignItems: "center",
            border: "0.5px solid #e0e0e0",
            px: { xs: "4px", sm: "24px" },
            "&:hover": {
              backgroundColor: "rgb(245, 246, 250)",
            },
          }}
        >
          <Typography
            sx={{
              width: { xs: "50px", md: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {doctor.id}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {doctor.name}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", md: "50px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {doctor.age}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", md: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {doctor.gender}
          </Typography>
          <Typography
            sx={{
              width: { xs: "90px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {doctor.phone}
          </Typography>
          <Typography
            sx={{
              width: { xs: "150px", md: "170px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {doctor.certification}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", md: "120px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
            }}
          >
            {doctor.experience}
          </Typography>
          <Typography
            sx={{
              width: { xs: "90px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: doctor.status ? "green" : "#daa90aff",
            }}
          >
            {doctor.status ? "Đã xác thực" : "Chưa xác thực"}
          </Typography>
          <Typography
            onClick={() => setSelectedDoctor(doctor)}
            sx={{
              width: { xs: "70px", md: "90px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "rgb(83, 82, 237)",
              "&:hover": {
                color: "rgb(72, 52, 212)",
                cursor: "pointer",
              },
            }}
          >
            Chi tiết
          </Typography>
        </Box>
      ))}
      {selectedDoctor && (
        <Detail doctor={selectedDoctor} setSelectedDoctor={setSelectedDoctor} />
      )}
    </Box>
  );
}
