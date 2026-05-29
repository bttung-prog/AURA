import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import axios from "axios";

export default function ModifyPackage({ setOpen, pkg, onSuccess }) {
  const [name, setName] = useState(pkg.name);
  const [description, setDescription] = useState(pkg.description);
  const [price, setPrice] = useState(pkg.price);
  const [duration, setDuration] = useState(pkg.duration);
  const [uploadCount, setUploadCount] = useState(pkg.uploadCount);

  const isDisable = () => {
    return !name || !price || !duration || !uploadCount;
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/packages/${pkg.id}`, {
        name,
        description,
        price: Number(price),
        expiry: Number(duration),
        max_uploads: Number(uploadCount),
      });
      alert("Cập nhật gói khám thành công!");
      setOpen(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi cập nhật gói khám.");
    }
  };

  return (
    <>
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
              Cập nhật gói khám
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setOpen(false)}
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
              Tên Gói Khám <span style={{ color: "#ff0000" }}>*</span>
            </Typography>
            <TextField
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              Mô Tả
            </Typography>
            <TextField
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
                Giá Tiền (VND) <span style={{ color: "#ff0000" }}>*</span>
              </Typography>
              <TextField
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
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
                Hạn Sử Dụng (Ngày) <span style={{ color: "#ff0000" }}>*</span>
              </Typography>
              <TextField
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                type="number"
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
              Số Lần Upload Tối Đa <span style={{ color: "#ff0000" }}>*</span>
            </Typography>
            <TextField
              value={uploadCount}
              onChange={(e) => setUploadCount(e.target.value)}
              type="number"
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
          <Button
            variant="contained"
            size="medium"
            disabled={isDisable()}
            onClick={handleUpdate}
            sx={{
              backgroundColor: "rgba(83, 82, 237)",
              fontWeight: "bold",
              "&:disabled": {
                backgroundColor: "rgba(83, 82, 237)",
                color: "white",
                opacity: 0.7,
                pointerEvents: "auto",
                cursor: "not-allowed",
              },
            }}
          >
            Cập nhật gói khám
          </Button>
        </Box>
      </Box>
    </>
  );
}
