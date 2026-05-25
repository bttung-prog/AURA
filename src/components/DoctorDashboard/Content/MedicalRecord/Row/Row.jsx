import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row() {
  const [selectedRecord, setSelectedRecord] = useState(null);

  const recordList = [
    {
      recordID: "#BA001",
      patientID: "#BN001",
      name: "Nguyễn Văn A",
      age: "25",
      gender: "Nam",
      date: "01/01/2022",
      description: "-",
      status: "Đã phân tích",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {recordList.map((record, index) => (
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
              width: { xs: "80px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {record.recordID}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "100px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {record.patientID}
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
            {record.name}
          </Typography>
          <Typography
            sx={{
              width: { xs: "40px", sm: "50px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              borderRadius: "24px",
            }}
          >
            {record.age}
          </Typography>
          <Typography
            sx={{
              width: { xs: "60px", sm: "90px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {record.gender}
          </Typography>
          <Typography
            sx={{
              width: { xs: "90px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {record.date}
          </Typography>
          <Typography
            sx={{
              width: { xs: "120px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {record.description}
          </Typography>
          <Box
            sx={{
              width: { xs: "90px", sm: "150px" },
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "black",
            }}
          >
            {record.status}
          </Box>
          <Typography
            onClick={() => setSelectedRecord(record)}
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
      {selectedRecord && (
        <Detail record={selectedRecord} setSelectedRecord={setSelectedRecord} />
      )}
    </Box>
  );
}
