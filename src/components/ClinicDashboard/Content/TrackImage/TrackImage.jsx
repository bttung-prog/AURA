import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";
import { useState, useEffect } from "react";
import axios from "axios";

export default function TrackImage() {
  const [images, setImages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchTrackingImages = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/clinics/tracking-images", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setImages(res.data);
      } catch (err) {
        console.error("Error fetching tracking images:", err);
      }
    };
    fetchTrackingImages();
  }, []);

  const filteredImages = images.filter((img) =>
    img.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Lịch sử phân tích ảnh</title>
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
            flexDirection: { xs: "column", sm: "row" },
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
            Lịch sử phân tích ảnh
          </Typography>
          <TextField
            id="search-task"
            placeholder="Tìm kiếm ID ảnh"
            variant="outlined"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{ pointerEvents: "none" }}
                  >
                    🔍
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                width: "240px",
                height: "36px",
                borderRadius: "16px",
                boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
                backgroundColor: "rgba(245, 246, 250, 0.5)",
                "& fieldset": {
                  borderColor: "gray",
                },

                "&:hover fieldset": {
                  borderColor: "black",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "black",
                },
              },

              "& input": {
                color: "black",
              },

              "& .MuiInputLabel-root": {
                color: "gray",
              },

              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "black",
              },
            }}
          />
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
                width: { xs: "60px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              ID ảnh
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "170px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tên tệp
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Bệnh nhân
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày tải
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày gửi
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {filteredImages.map((image, index) => (
            <Row key={index} image={image} />
          ))}
        </Box>
      </Box>
    </>
  );
}
