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
      dateOfBirth: "01/01/2000",
      phone: "0123456789",
      imageCount: 10,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      dateOfBirth: "01/01/2000",
      phone: "0123456790",
      imageCount: 11,
    },
    {
      id: "#BN003",
      name: "Trần Thị C",
      age: "27",
      gender: "Nữ",
      dateOfBirth: "01/01/2000",
      phone: "0123456791",
      imageCount: 12,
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
              width: { xs: "50px", md: "100px" },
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
              width: { xs: "100px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {patient.name}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", md: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
            }}
          >
            {patient.age}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", md: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {patient.gender}
          </Typography>
          <Typography
            sx={{
              width: { xs: "80px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {patient.dateOfBirth}
          </Typography>
          <Typography
            sx={{
              width: { xs: "80px", md: "130px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {patient.phone}
          </Typography>
          <Typography
            sx={{
              width: { xs: "90px", md: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
            }}
          >
            {patient.imageCount}
          </Typography>
          <Typography
            onClick={() => setSelectedPatient(patient)}
            sx={{
              width: { xs: "70px", md: "100px" },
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
