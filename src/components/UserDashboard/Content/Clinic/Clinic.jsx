import { useState, useEffect, useContext } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";
import { AuthContext } from "../../../../context/AuthContext";

export default function Clinic() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/users/all-clinics",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setClinics(response.data);
      } catch (error) {
        console.error("Error fetching clinics:", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchClinics();
    }
  }, [token]);
  // Đã thay thế mock data bằng dữ liệu từ API

  return (
    <>
      <Helmet>
        <title>Phòng khám</title>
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
        <Typography
          sx={{
            color: "black",
            fontSize: { xs: "16px", sm: "24px" },
            fontWeight: "bold",
          }}
        >
          Phòng khám
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
          }}
        >
          {loading ? (
            <Typography sx={{ color: "gray" }}>
              Đang tải danh sách phòng khám...
            </Typography>
          ) : clinics.length === 0 ? (
            <Typography sx={{ color: "gray" }}>
              Không có phòng khám nào.
            </Typography>
          ) : (
            clinics.map((clinic, index) => (
              <Box
                key={index}
                sx={{
                  flex: "0 1 calc(25% - 24px)",
                  minWidth: "250px",
                  display: "flex",
                  flexDirection: "column",
                  border: "0.5px solid #e0e0e0",
                  boxShadow: "0 0 16px rgba(83, 82, 237, 0.15)",
                  borderRadius: "16px",
                  gap: "16px",
                  p: "24px",
                  backgroundColor: "white",
                }}
              >
                <Typography
                  sx={{
                    color: "rgb(83, 82, 237)",
                    fontSize: { xs: "16px", sm: "20px" },
                    fontWeight: "bold",
                  }}
                >
                  {clinic.name}
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "16px" },
                    fontWeight: "bold",
                  }}
                >
                  📍 Địa chỉ:{" "}
                  <span style={{ fontWeight: "normal" }}>{clinic.address}</span>
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "16px" },
                    fontWeight: "bold",
                  }}
                >
                  📞 Số điện thoại:{" "}
                  <span style={{ fontWeight: "normal" }}>{clinic.phone}</span>
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "16px" },
                    fontWeight: "bold",
                  }}
                >
                  🌐 Website:{" "}
                  <span style={{ fontWeight: "normal" }}>{clinic.website}</span>
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    height: { xs: "40px", sm: "auto" },
                    fontSize: { xs: "13px", sm: "16px" },
                    fontWeight: "medium",
                    backgroundColor: "rgb(83, 82, 237)",
                    "&:hover": {
                      backgroundColor: "rgb(72, 52, 212)",
                    },
                  }}
                >
                  Đặt lịch khám
                </Button>
              </Box>
            ))
          )}
        </Box>
      </Box>
    </>
  );
}
