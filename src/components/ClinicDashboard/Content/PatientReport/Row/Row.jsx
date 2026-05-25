import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row({ report }) {
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <>
      <Box
        sx={{
          height: "55px",
          display: "flex",
          alignItems: "center",
          border: "0.5px solid #e0e0e0",
          px: "24px",
          "&:hover": {
            backgroundColor: "rgb(245, 246, 250)",
          },
        }}
      >
        <Typography
          sx={{
            width: { xs: "70px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {report.reportID}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", sm: "170px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {report.patientName}
        </Typography>
        <Typography
          sx={{
            width: { xs: "70px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {report.date}
        </Typography>
        <Box
          sx={{
            width: { xs: "90px", sm: "150px" },
            display: "flex",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "12px", sm: "14px", md: "16px" },
              color: "white",
              backgroundColor:
                report.riskLevel === "Thấp"
                  ? "#2e7d32"
                  : report.riskLevel === "Trung bình"
                    ? "#ff9800"
                    : "#d32f2f",
              px: { xs: "4px", sm: "12px" },
              borderRadius: "24px",
            }}
          >
            {report.riskLevel}
          </Typography>
        </Box>
        <Typography
          sx={{
            width: { xs: "120px", sm: "170px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {report.doctorName}
        </Typography>
        <Typography
          sx={{
            width: { xs: "90px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          Hoàn thành
        </Typography>
        <Typography
          onClick={() => setSelectedReport(report)}
          sx={{
            width: { xs: "70px", sm: "120px" },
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
      {selectedReport && (
        <Detail report={selectedReport} setSelectedReport={setSelectedReport} />
      )}
    </>
  );
}
