import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import RetinalImage from "./RetinalImage/RetinalImage";
import axios from "axios";

export default function SendImage() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Tất cả");
  const [retinalImages, setRetinalImages] = useState([]);
  const [totalSize, setTotalSize] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5000/api/clinics/images", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setRetinalImages(response.data);
        const size = response.data.reduce((acc, curr) => acc + (curr.rawSize || 0), 0);
        setTotalSize(size);
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };
    fetchImages();
  }, []);

  const formatTotalSize = (bytes) => {
    if (bytes === 0) return "0 MB";
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    } else {
      return (bytes / 1024).toFixed(0) + " KB";
    }
  };

  const filteredImages = retinalImages.filter((image) => {
    if (status === "Tất cả") return true;
    else if (status === "Chưa gửi") return !image.sent;
    else if (status === "Đã gửi") return image.sent;
  });

  const handleChange = () => {
    setOpen(!open);
  };

  const handleStatusChange = (status) => {
    setStatus(status);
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

  return (
    <>
      <Helmet>
        <title>Gửi ảnh AI</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "0px", sm: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: "48px", sm: "0px" },
          }}
        >
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgb(83, 82, 237)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng ảnh
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              {retinalImages.length}
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(7, 150, 33, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng ảnh đã gửi
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(222, 100, 8, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng dung lượng ảnh
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              {formatTotalSize(totalSize)}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            borderLeft: "5px solid rgb(83, 82, 237)",
            boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
            borderRadius: "12px",
            gap: "8px",
            p: "24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              gap: { xs: "48px", sm: "0px" },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontWeight: "bold",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Thư viện ảnh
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
                      onClick={() => handleStatusChange("Chưa gửi")}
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
                      Chưa gửi
                    </Button>
                    <Button
                      onClick={() => handleStatusChange("Đã gửi")}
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
                      Đã gửi
                    </Button>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              flexWrap: "wrap",
              gap: "2px",
            }}
          >
            {filteredImages.map((image, index) => (
              <RetinalImage key={index} retinalImage={image} />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}
