import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function AddDoctor({ setOpenReason }) {
  const [reason, setReason] = useState("");
  const isDisabled = !reason.trim();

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
          width: { xs: "95%", sm: "600px" },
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
            Lý do khóa tài khoản
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setOpenReason(false)}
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
        <TextField
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Nhập lý do"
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
        <Button
          variant="contained"
          disabled={isDisabled}
          sx={{
            width: { xs: "100%", sm: "150px" },
            height: { xs: "40px", sm: "auto" },
            fontSize: { xs: "13px", sm: "16px" },
            fontWeight: "medium",
            backgroundColor: "#f44336",

            "&:disabled": {
              backgroundColor: "#f44336",
              color: "white",
              opacity: 0.7,
              pointerEvents: "auto",
              cursor: "not-allowed",
            },
          }}
        >
          Xác nhận khóa
        </Button>
      </Box>
    </Box>
  );
}
