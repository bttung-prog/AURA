import { useState, useContext } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import axios from "axios";
import { AuthContext } from "../../../../../context/AuthContext";

export default function ChangePassword({ setChangePassword }) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [currentPasswordError, setCurrentPasswordError] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");

  const [newPasswordError, setNewPasswordError] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { token } = useContext(AuthContext);

  const handlePasswordError = (value) => {
    if (!value) {
      setCurrentPasswordError("Vui lòng nhập mật khẩu");
      return;
    }

    if (value.length < 8) {
      setCurrentPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    setCurrentPasswordError("");
  };

  const handleCurrentPasswordChange = (event) => {
    const value = event.target.value;
    setCurrentPassword(value);
    handlePasswordError(value);
  };

  const handleNewPasswordError = (value) => {
    if (!value) {
      setNewPasswordError("Vui lòng nhập mật khẩu");
      return;
    }

    if (value.length < 8) {
      setNewPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    setNewPasswordError("");
  };

  const handleNewPasswordChange = (event) => {
    const value = event.target.value;
    setNewPassword(value);
    handleNewPasswordError(value);
  };

  const handleConfirmPasswordError = (value) => {
    if (!value) {
      setConfirmPasswordError("Vui lòng nhập mật khẩu");
      return;
    }

    if (value.length < 8) {
      setConfirmPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    setConfirmPasswordError("");
  };

  const handleConfirmPasswordChange = (event) => {
    const value = event.target.value;
    setConfirmPassword(value);
    handleConfirmPasswordError(value);
  };

  const handleCheckPasswordError = () => {
    if (newPassword !== confirmPassword) {
      setConfirmPasswordError("Mật khẩu không khớp");
    }
  };

  const handleSave = async () => {
    handlePasswordError(currentPassword);
    handleNewPasswordError(newPassword);
    handleConfirmPasswordError(confirmPassword);
    handleCheckPasswordError();

    if (
      !currentPassword ||
      currentPassword.length < 8 ||
      !newPassword ||
      newPassword.length < 8 ||
      newPassword !== confirmPassword
    ) {
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(response.data.message);
      setChangePassword(false);
    } catch (error) {
      console.error("Change password error:", error);
      if (error.response && error.response.data.message) {
        setCurrentPasswordError(error.response.data.message);
      } else {
        alert("Đã xảy ra lỗi khi thay đổi mật khẩu.");
      }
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
            Thay đổi mật khẩu
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setChangePassword(false)}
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
            Mật khẩu hiện tại
          </Typography>
          <TextField
            value={currentPassword}
            error={!!currentPasswordError}
            helperText={currentPasswordError}
            onChange={handleCurrentPasswordChange}
            placeholder="Nhập mật khẩu hiện tại"
            type={showCurrentPassword ? "text" : "password"}
            slotProps={{
              input: {
                endAdornment: (
                  <IconButton
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    sx={{
                      width: "24px",
                      height: "24px",
                      color: "black",
                    }}
                  >
                    {showCurrentPassword ? (
                      <VisibilityIcon />
                    ) : (
                      <VisibilityOffIcon />
                    )}
                  </IconButton>
                ),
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
              Mật khẩu mới
            </Typography>
            <TextField
              placeholder="Nhập mật khẩu mới"
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              error={!!newPasswordError}
              helperText={newPasswordError}
              onChange={handleNewPasswordChange}
              slotProps={{
                input: {
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      sx={{
                        width: "24px",
                        height: "24px",
                        color: "black",
                      }}
                    >
                      {showNewPassword ? (
                        <VisibilityIcon />
                      ) : (
                        <VisibilityOffIcon />
                      )}
                    </IconButton>
                  ),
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
              Xác nhận mật khẩu
            </Typography>
            <TextField
              placeholder="Xác nhận mật khẩu"
              type={showNewPassword ? "text" : "password"}
              value={confirmPassword}
              error={!!confirmPasswordError}
              helperText={confirmPasswordError}
              onChange={handleConfirmPasswordChange}
              onBlur={handleCheckPasswordError}
              slotProps={{
                input: {
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      sx={{
                        width: "24px",
                        height: "24px",
                        color: "black",
                      }}
                    >
                      {showNewPassword ? (
                        <VisibilityIcon />
                      ) : (
                        <VisibilityOffIcon />
                      )}
                    </IconButton>
                  ),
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
            width: "100%",
            display: "flex",
            gap: "16px",
          }}
        >
          <Button
            onClick={handleSave}
            variant="contained"
            size="medium"
            sx={{
              width: { xs: "45%", sm: "20%" },
              backgroundColor: "rgb(83, 82, 237)",
              fontWeight: "bold",
            }}
          >
            Lưu thay đổi
          </Button>
          <Button
            onClick={() => setChangePassword(false)}
            variant="contained"
            size="medium"
            sx={{
              backgroundColor: "rgba(239, 80, 96, 1)",
              fontWeight: "bold",
            }}
          >
            Hủy
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
