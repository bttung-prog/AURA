import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import axios from "axios";

export default function Detail({ patient, setSelectedPatient, onRefresh }) {
  const [openConfirm, setOpenConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDeletePatient = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("token");
      await axios.delete(
        `http://localhost:5000/api/clinics/patients/${patient.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setOpenConfirm(false);
      setSelectedPatient(null);
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Lỗi hệ thống. Vui lòng thử lại sau.",
      );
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
            }}
          >
            Thông tin bệnh nhân
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setSelectedPatient(null)}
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
            display: "flex",
            flexDirection: "row",
            gap: "8px",
          }}
        >
          <Box
            sx={{
              width: "50%",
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
              Họ và tên
            </Typography>
            <TextField
              value={patient.name}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
          <Box
            sx={{
              width: "50%",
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
              Email
            </Typography>
            <TextField
              value={patient.email}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
          }}
        >
          <Box
            sx={{
              width: "50%",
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
              Tuổi/Giới tính
            </Typography>
            <TextField
              value={patient.age + "/" + patient.gender}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
          <Box
            sx={{
              width: "50%",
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
              Số điện thoại
            </Typography>
            <TextField
              value={patient.phone}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
          }}
        >
          <Box
            sx={{
              width: "50%",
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
              Ngày sinh
            </Typography>
            <TextField
              value={patient.dateOfBirth}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
          <Box
            sx={{
              width: "50%",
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
              Số lượng ảnh
            </Typography>
            <TextField
              value={patient.imageCount}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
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
          </Box>
        </Box>
        <Button
          variant="contained"
          onClick={() => setOpenConfirm(true)}
          sx={{
            width: { xs: "100%", sm: "50px" },
            height: { xs: "40px", sm: "auto" },
            fontSize: { xs: "13px", sm: "16px" },
            fontWeight: "medium",
            backgroundColor: "rgb(239, 80, 96, 1)",
            "&:hover": {
              backgroundColor: "rgb(220, 68, 85, 1)",
            },
          }}
        >
          Xóa
        </Button>
      </Box>

      {openConfirm && (
        <Box
          sx={{
            width: "100vw",
            height: "100vh",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1001,
            bgcolor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: { xs: "95%", sm: "500px" },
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
                Xác nhận xóa
              </Typography>
              <Button
                variant="outlined"
                onClick={() => setOpenConfirm(false)}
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

            <Typography
              sx={{
                fontSize: "16px",
                color: "black",
                mt: 1,
                mb: 2,
              }}
            >
              Bạn có chắc chắn muốn xóa thông tin của bệnh nhân này không? Hành
              động này không thể hoàn tác.
            </Typography>

            <Box
              sx={{ display: "flex", gap: "16px", justifyContent: "flex-end" }}
            >
              {error && (
                <Typography
                  sx={{
                    color: "red",
                    fontSize: "14px",
                    width: "100%",
                    mb: 1,
                    textAlign: "right",
                  }}
                >
                  {error}
                </Typography>
              )}
              <Button
                variant="outlined"
                onClick={() => setOpenConfirm(false)}
                disabled={loading}
                sx={{
                  color: "black",
                  border: "0.5px solid #e0e0e0",
                  fontSize: "16px",
                  fontWeight: "bold",
                  width: { xs: "50%", sm: "150px" },
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                  },
                }}
              >
                Hủy
              </Button>
              <Button
                variant="contained"
                onClick={handleDeletePatient}
                disabled={loading}
                sx={{
                  width: { xs: "50%", sm: "150px" },
                  height: { xs: "40px", sm: "auto" },
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "medium",
                  backgroundColor: "rgb(239, 80, 96, 1)",
                  "&:hover": {
                    backgroundColor: "rgb(220, 68, 85, 1)",
                  },
                }}
              >
                {loading ? "Đang xử lý..." : "Xác nhận"}
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}
