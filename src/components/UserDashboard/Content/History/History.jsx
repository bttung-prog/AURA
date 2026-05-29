import { useState, useEffect, useContext } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import axios from "axios";

import Row from "./Rows/Row";
import { AuthContext } from "../../../../context/AuthContext";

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

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/images/my-images",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setRows(response.data);
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchImages();
    }
  }, [token]);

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
              Dung lượng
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
          {loading ? (
            <Typography sx={{ p: 3, color: "gray" }}>
              Đang tải lịch sử...
            </Typography>
          ) : filteredRows.length === 0 ? (
            <Typography sx={{ p: 3, color: "gray" }}>
              Không có hình ảnh nào.
            </Typography>
          ) : (
            filteredRows.map((row, index) => <Row key={index} row={row} />)
          )}
        </Box>
      </Box>
    </>
  );
}
