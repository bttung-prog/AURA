import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Row from "./Row/Row";

export default function PatientReport() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Tất cả");

  const handleChange = () => setOpen(!open);
  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    setOpen(false);
  };

  useEffect(() => {
    const handleClose = (e) => {
      if (!e.target.closest("#dropdown-button")) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClose);
    return () => document.removeEventListener("mousedown", handleClose);
  }, []);

  const reports = [
    {
      reportID: "#BC001",
      patientName: "Nguyễn Văn A",
      date: "01/01/2022",
      riskLevel: "Thấp",
      doctorName: "BS. Nguyễn Văn B",
    },
    {
      reportID: "#BC002",
      patientName: "Nguyễn Văn B",
      date: "02/01/2022",
      riskLevel: "Trung bình",
      doctorName: "BS. Nguyễn Văn C",
    },
    {
      reportID: "#BC003",
      patientName: "Nguyễn Văn C",
      date: "03/01/2022",
      riskLevel: "Cao",
      doctorName: "BS. Nguyễn Văn D",
    },
    {
      reportID: "#BC004",
      patientName: "Nguyễn Văn D",
      date: "04/01/2022",
      riskLevel: "Thấp",
      doctorName: "BS. Nguyễn Văn E",
    },
    {
      reportID: "#BC005",
      patientName: "Nguyễn Văn E",
      date: "05/01/2022",
      riskLevel: "Trung bình",
      doctorName: "BS. Nguyễn Văn F",
    },
  ];

  const filteredReports = reports.filter((report) => {
    if (status === "Tất cả") {
      return true;
    }
    return report.riskLevel === status;
  });

  return (
    <>
      <Helmet>
        <title>Báo cáo bệnh nhân</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "4px", sm: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: "8px", sm: "0px" },
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Báo cáo bệnh nhân
          </Typography>
          <Box
            id="dropdown-button"
            sx={{
              display: "flex",
              gap: "8px",
            }}
          >
            <Box
              sx={{
                position: "relative",
              }}
            >
              <Button
                variant="outlined"
                endIcon={
                  open ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />
                }
                onClick={handleChange}
                sx={{
                  width: { xs: "150px", sm: "170px" },
                  height: "40px",
                  borderRadius: "8px",
                  color: "black",
                  border: "0.5px solid #e0e0e0",
                  boxShadow: "0 0 16px rgba(83, 82, 237, 0.15)",
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                  },
                }}
              >
                {status}
              </Button>
              {open && (
                <Box
                  sx={{
                    position: "absolute",
                    top: "100%",
                    left: "0",
                    right: "0",
                    zIndex: 1,
                    backgroundColor: "white",
                    border: "0.5px solid #e0e0e0",
                    borderRadius: "8px",
                    boxShadow: "0 0 16px rgba(83, 82, 237, 0.15)",
                  }}
                >
                  <Button
                    onClick={() => handleStatusChange("Tất cả")}
                    sx={{
                      width: "100%",
                      height: "40px",
                      borderRadius: "0px",
                      color: "black",
                      border: "0.5px solid #e0e0e0",
                      fontSize: { xs: "13px", sm: "16px" },
                      "&:hover": {
                        backgroundColor: "#e0e0e0",
                      },
                    }}
                  >
                    Tất cả
                  </Button>
                  <Button
                    onClick={() => handleStatusChange("Thấp")}
                    sx={{
                      width: "100%",
                      height: "40px",
                      borderRadius: "0px",
                      color: "black",
                      border: "0.5px solid #e0e0e0",
                      fontSize: { xs: "13px", sm: "16px" },
                      "&:hover": {
                        backgroundColor: "#e0e0e0",
                      },
                    }}
                  >
                    Thấp
                  </Button>
                  <Button
                    onClick={() => handleStatusChange("Trung bình")}
                    sx={{
                      width: "100%",
                      height: "40px",
                      borderRadius: "0px",
                      color: "black",
                      border: "0.5px solid #e0e0e0",
                      fontSize: { xs: "13px", sm: "16px" },
                      "&:hover": {
                        backgroundColor: "#e0e0e0",
                      },
                    }}
                  >
                    Trung bình
                  </Button>
                  <Button
                    onClick={() => handleStatusChange("Cao")}
                    sx={{
                      width: "100%",
                      height: "40px",
                      borderRadius: "0px",
                      color: "black",
                      border: "0.5px solid #e0e0e0",
                      fontSize: { xs: "13px", sm: "16px" },
                      "&:hover": {
                        backgroundColor: "#e0e0e0",
                      },
                    }}
                  >
                    Cao
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            width: "100%",
            overflowX: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "flex-start", sm: "center" },
            color: "black",
          }}
        >
          <Box
            sx={{
              height: "45px",
              display: "flex",
              alignItems: "center",
              border: "0.5px solid #e0e0e0",
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
              backgroundColor: "rgb(245, 246, 250)",
              color: "black",
              px: "24px",
            }}
          >
            <Typography
              sx={{
                width: { xs: "70px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Mã báo cáo
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "170px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Bệnh nhân
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày tạo
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Mức độ rủi ro
            </Typography>
            <Typography
              sx={{
                width: { xs: "120px", sm: "170px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Bác sĩ phụ trách
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {filteredReports.map((report, index) => (
            <Row key={index} report={report} />
          ))}
        </Box>
      </Box>
    </>
  );
}
