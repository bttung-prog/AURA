import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Reason from "./Reason/Reason";
import UnlockConfirm from "./UnlockConfirm/UnlockConfirm";

export default function Detail({ account, setSelectedAccount }) {
  const [openReason, setOpenReason] = useState(false);
  const [openUnlock, setOpenUnlock] = useState(false);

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
              }}
            >
              Thông tin người dùng
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setSelectedAccount(null)}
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
                Email
              </Typography>
              <TextField
                value={account.email}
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
                Họ và tên
              </Typography>
              <TextField
                value={account.name}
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
                Vai trò
              </Typography>
              <TextField
                value={account.role}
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
                Trạng thái xác thực
              </Typography>
              <TextField
                value={account.isVerify ? "Đã xác thực" : "Chưa xác thực"}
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
                Trạng thái khóa
              </Typography>
              <TextField
                value={account.isLock ? "Đã khóa" : "Chưa khóa"}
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
                Lý do khóa
              </Typography>
              <TextField
                value={account.reason}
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
          {account.role === "Bác sĩ" && (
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
                Số chứng chỉ hành nghề
              </Typography>
              <TextField
                value={account.certificate}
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
          )}

          {account.role === "Phòng khám" && (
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
                Số giấy phép kinh doanh
              </Typography>
              <TextField
                value={account.certificate}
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
          )}
          <Box
            sx={{
              height: "40px",
              display: "flex",
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              disabled={account.isVerify}
              size="medium"
              sx={{
                backgroundColor: "rgba(4, 123, 66, 1)",
                fontWeight: "bold",
                "&:disabled": {
                  backgroundColor: "#4caf50",
                  color: "white",
                  opacity: 0.7,
                  pointerEvents: "auto",
                  cursor: "not-allowed",
                },
              }}
            >
              {account.isVerify ? "✅ Đã xác thực" : "Xác thực"}
            </Button>
            <Button
              onClick={
                account.isLock
                  ? () => setOpenUnlock(true)
                  : () => setOpenReason(true)
              }
              variant="contained"
              size="medium"
              sx={{
                fontWeight: "bold",
                backgroundColor: account.isLock ? "#eef5eeff" : "#f44336",
                color: account.isLock ? "black" : "white",
              }}
            >
              {account.isLock ? "🔓 Mở khóa" : "🔒 Khóa tài khoản"}
            </Button>
          </Box>
        </Box>
      </Box>
      {openReason && (
        <Reason openReason={openReason} setOpenReason={setOpenReason} />
      )}
      {openUnlock && <UnlockConfirm setOpenUnlock={setOpenUnlock} />}
    </>
  );
}
