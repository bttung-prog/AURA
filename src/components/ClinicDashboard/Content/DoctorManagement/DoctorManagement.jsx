import { useState, useEffect } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";
import AddDoctor from "./AddDoctor/AddDoctor";

export default function DoctorManagement() {
  const [addDoctor, setAddDoctor] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/clinics/doctors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDoctors(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "System error. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleDoctorAdded = () => {
    fetchDoctors();
  };

  return (
    <>
      <Helmet>
        <title>Quản lý bác sĩ</title>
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
            Danh sách bác sĩ
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <TextField
              id="search-task"
              placeholder="Nhập họ và tên bác sĩ"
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
                  width: { xs: "150px", sm: "240px" },
                  height: { xs: "32px", sm: "36px" },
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
            <Button
              onClick={() => setAddDoctor(true)}
              variant="contained"
              sx={{
                height: "36px",
                backgroundColor: "rgb(83, 82, 237)",
                color: "#FFFFFF",
                fontWeight: "bold",
                px: "24px",
                py: "8px",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(83, 82, 237, 0.2)",
                "&:hover": {
                  backgroundColor: "rgb(63, 62, 207)",
                },
              }}
            >
              Thêm bác sĩ
            </Button>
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
                width: { xs: "100px", md: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Họ tên
            </Typography>
            <Typography
              sx={{
                width: { xs: "40px", md: "50px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tuổi
            </Typography>
            <Typography
              sx={{
                width: { xs: "60px", md: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Giới tính
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", md: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Điện thoại
            </Typography>
            <Typography
              sx={{
                width: { xs: "150px", md: "170px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Chứng chỉ hành nghề
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", md: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Kinh nghiệm
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", md: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", md: "90px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {loading ? (
            <Typography sx={{ p: 2 }}>Đang tải danh sách bác sĩ...</Typography>
          ) : error ? (
            <Typography sx={{ p: 2, color: "red" }}>{error}</Typography>
          ) : doctors.length === 0 ? (
            <Typography sx={{ p: 2 }}>Phòng khám chưa có bác sĩ nào.</Typography>
          ) : (
            doctors
              .filter((doctor) =>
                doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((doctor, index) => (
                <Row key={index} doctor={doctor} onRefresh={fetchDoctors} />
              ))
          )}
        </Box>
      </Box>
      {addDoctor && (
        <AddDoctor
          setAddDoctor={setAddDoctor}
          onSuccess={handleDoctorAdded}
        />
      )}
    </>
  );
}
