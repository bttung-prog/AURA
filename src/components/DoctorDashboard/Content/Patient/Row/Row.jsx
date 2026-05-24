import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  const patientList = [
    {
      id: "#BN001",
      name: "Nguyễn Văn A",
      age: "25",
      gender: "Nam",
      phone: "0123456789",
      date: "01/01/2022",
      status: "Đang điều trị",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: "Đã hoàn thành",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {patientList.map((patient, index) => (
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
              width: { xs: "60px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {patient.id}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {patient.name}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {patient.age}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {patient.gender}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {patient.phone}
          </Typography>
          <Typography
            sx={{
              width: { xs: "100px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
            }}
          >
            {patient.date}
          </Typography>
          <Box
            sx={{
              width: { xs: "100px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
            }}
          >
            {patient.status}
          </Box>
          <Typography
            onClick={() => setSelectedPatient(patient)}
            sx={{
              width: { xs: "70px", sm: "100px" },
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
      {selectedPatient && (
        <Detail
          patient={selectedPatient}
          setSelectedPatient={setSelectedPatient}
        />
      )}
    </Box>
  );
}
