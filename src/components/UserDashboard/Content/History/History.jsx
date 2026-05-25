import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import Row from "./Rows/Row";

export default function History() {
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

  const rows = [
    {
      fileName: "Phân tích võng mạc",
      fileType: "JPG",
      fileSize: "1MB",
      uploadTime: "2026-05-01 08:30",
      status: false,
      riskLevel: "Thấp",
      description: "Chưa phát hiện dấu hiệu bất thường",
    },
    {
      fileName: "Kiểm tra đáy mắt",
      fileType: "PNG",
      fileSize: "2.4MB",
      uploadTime: "2026-05-02 14:15",
      status: true,
      riskLevel: "Cao",
      description: "Có dấu hiệu tổn thương võng mạc",
    },
    {
      fileName: "Phân tích mắt trái",
      fileType: "JPEG",
      fileSize: "850KB",
      uploadTime: "2026-05-03 09:12",
      status: false,
      riskLevel: "Trung bình",
      description: "Ảnh mờ nhẹ, cần kiểm tra lại",
    },
    {
      fileName: "Quét võng mạc bệnh nhân A",
      fileType: "JPG",
      fileSize: "3.1MB",
      uploadTime: "2026-05-04 17:45",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện vùng xuất huyết nhỏ",
    },
    {
      fileName: "Kiểm tra thị lực",
      fileType: "PNG",
      fileSize: "1.7MB",
      uploadTime: "2026-05-05 11:05",
      status: false,
      riskLevel: "Thấp",
      description: "Không phát hiện bất thường",
    },
    {
      fileName: "Phân tích võng mạc mắt phải",
      fileType: "JPEG",
      fileSize: "4.6MB",
      uploadTime: "2026-05-06 19:20",
      status: true,
      riskLevel: "Trung bình",
      description: "Có dấu hiệu mạch máu giãn nhẹ",
    },
    {
      fileName: "Ảnh đáy mắt",
      fileType: "JPG",
      fileSize: "920KB",
      uploadTime: "2026-05-07 07:50",
      status: false,
      riskLevel: "Thấp",
      description: "Ảnh đủ điều kiện phân tích",
    },
    {
      fileName: "Kiểm tra võng mạc định kỳ",
      fileType: "PNG",
      fileSize: "5.2MB",
      uploadTime: "2026-05-08 13:40",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện nguy cơ tiểu đường võng mạc",
    },
    {
      fileName: "Phân tích mắt tổng quát",
      fileType: "JPEG",
      fileSize: "2MB",
      uploadTime: "2026-05-09 10:10",
      status: false,
      riskLevel: "Trung bình",
      description: "Cần chụp lại để tăng độ chính xác",
    },
    {
      fileName: "Quét mắt AI",
      fileType: "JPG",
      fileSize: "6.8MB",
      uploadTime: "2026-05-10 16:55",
      status: true,
      riskLevel: "Cao",
      description: "Phát hiện nhiều vùng bất thường",
    },
  ];

  const filteredRows = rows.filter((row) => {
    if (status === "Tất cả") return true;
    else if (status === "Chưa phân tích") return !row.status;
    else if (status === "Đã phân tích") return row.status;
  });

  return (
    <>
      <Helmet>
        <title>Lịch sử</title>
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
            Lịch sử tải ảnh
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
                    onClick={() => handleStatusChange("Chưa phân tích")}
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
                    Chưa phân tích
                  </Button>
                  <Button
                    onClick={() => handleStatusChange("Đã phân tích")}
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
                    Đã phân tích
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
              px: { xs: "4px", sm: "24px" },
            }}
          >
            <Typography
              sx={{
                width: { xs: "120px", sm: "210px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tên tệp
            </Typography>
            <Typography
              sx={{
                width: { xs: "60px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Loại tệp
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Kích thước
            </Typography>
            <Typography
              sx={{
                width: { xs: "120px", sm: "235px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "120px", sm: "190px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày tải
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {filteredRows.map((row, index) => (
            <Row key={index} row={row} />
          ))}
        </Box>
      </Box>
    </>
  );
}
