import { useState } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function AddPatient({ setAddPatient, onSuccess }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleAddPatient = async () => {
    if (!email.trim()) {
      setError("Vui lòng nhập email bệnh nhân");
      return;
    }
    
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/clinics/patients",
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          setAddPatient(false);
          if (onSuccess) onSuccess();
        }, 1500); // Close after 1.5s
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Lỗi hệ thống. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        bgcolor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "800px" },
          display: "flex",
          flexDirection: "column",
          bgcolor: "rgb(255, 255, 250)",
          boxShadow: "24px",
          gap: "16px",
          p: "24px",
          borderRadius: "16px",
          overflow: "hidden",
          overflowY: "auto",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 1000,
            backgroundColor: "rgb(255, 255, 250)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "24px" },
              fontWeight: "bold",
              color: "black",
            }}
          >
            Thêm bệnh nhân vào phòng khám
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setAddPatient(false)}
            sx={{
              color: "black",
              border: "0.5px solid #e0e0e0",
              fontSize: "16px",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#e0e0e0",
              },
            }}
          >
            Đóng
          </Button>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "14px", sm: "16px" },
              color: "black",
            }}
          >
            Email bệnh nhân
          </Typography>
          <TextField
            placeholder="Nhập email bệnh nhân"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "52px",
                borderRadius: "12px",

                "& fieldset": {
                  border: "2px solid #E0E0E0",
                  transition: "all 0.3s ease",
                },

                "&:hover fieldset": {
                  borderColor: "#bdbdbd",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "blue",
                },
              },

              "& .MuiInputBase-input": {
                height: "100%",
                boxSizing: "border-box",
                color: "black",
              },

              "& .MuiInputBase-input::placeholder": {
                color: "#bdbdbd",
                opacity: 1,
              },
            }}
          />
          {error && <Typography sx={{ color: "red", fontSize: "14px" }}>{error}</Typography>}
          {success && <Typography sx={{ color: "green", fontSize: "14px" }}>Thêm bệnh nhân thành công!</Typography>}
        </Box>
        <Button
          variant="contained"
          onClick={handleAddPatient}
          disabled={loading}
          sx={{
            width: { xs: "100%", sm: "160px" },
            height: { xs: "40px", sm: "auto" },
            fontSize: { xs: "13px", sm: "16px" },
            fontWeight: "medium",
            backgroundColor: "rgb(83, 82, 237)",
            "&:hover": {
              backgroundColor: "rgb(63, 62, 207)",
            },
          }}
        >
          {loading ? "Đang xử lý..." : "Thêm bệnh nhân"}
        </Button>
      </Box>
    </Box>
  );
}
