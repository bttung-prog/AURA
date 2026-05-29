import { useState, useEffect } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";
import AddPatient from "./AddPatient/AddPatient";

export default function PatientManagement() {
  const [addPatient, setAddPatient] = useState(false);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/clinics/patients", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPatients(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "System error. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handlePatientAdded = () => {
    fetchPatients();
  };

  return (
    <>
      <Helmet>
        <title>Quản lý bệnh nhân</title>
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
            Danh sách bệnh nhân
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
              placeholder="Tìm kiếm bệnh nhân"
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
              onClick={() => setAddPatient(true)}
              variant="contained"
              sx={{
                height: "36px",
                backgroundColor: "rgb(83, 82, 237)",
                color: "#FFFFFF",
                fontWeight: "bold",
                px: "8px",
                py: "8px",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(83, 82, 237, 0.2)",
                "&:hover": {
                  backgroundColor: "rgb(63, 62, 207)",
                },
              }}
            >
              Thêm bệnh nhân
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
                width: { xs: "40px", md: "100px" },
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
                width: { xs: "80px", md: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Ngày sinh
            </Typography>
            <Typography
              sx={{
                width: { xs: "80px", md: "130px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Điện thoại
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", md: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Số ảnh đã tải
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", md: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {loading ? (
            <Typography sx={{ p: 2 }}>Đang tải danh sách bệnh nhân...</Typography>
          ) : error ? (
            <Typography sx={{ p: 2, color: "red" }}>{error}</Typography>
          ) : patients.length === 0 ? (
            <Typography sx={{ p: 2 }}>Phòng khám chưa có bệnh nhân nào.</Typography>
          ) : (
            patients
              .filter((patient) =>
                patient.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((patient, index) => (
                <Row key={index} patient={patient} onRefresh={fetchPatients} />
              ))
          )}
        </Box>
      </Box>
      {addPatient && (
        <AddPatient setAddPatient={setAddPatient} onSuccess={handlePatientAdded} />
      )}
    </>
  );
}
