import { useState } from "react";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function Body() {
  const [userName, setUserName] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleUserNameChange = (event) => {
    setUserName(event.target.value);
    handleUserNameError(event);
  };

  const handleUserNameError = (event) => {
    const value = event.target.value;

    if (!value) {
      setUserNameError("Vui lòng nhập họ và tên");
      return;
    }

    setUserNameError("");
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    handleEmailError(event);
  };

  const handleEmailError = (event) => {
    const value = event.target.value;

    if (!value) {
      setEmailError("Vui lòng nhập email");
      return;
    }

    if (!isValidEmail(value)) {
      setEmailError("Email không hợp lệ");
      return;
    }

    setEmailError("");
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    handlePasswordError(event);
  };

  const handlePasswordError = (event) => {
    const value = event.target.value;

    if (!value) {
      setPasswordError("Vui lòng nhập mật khẩu");
      return;
    }

    if (value.length < 8) {
      setPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    setPasswordError("");
  };

  const handleConfirmPasswordChange = (event) => {
    setConfirmPassword(event.target.value);
    handleConfirmPasswordError(event);
  };

  const handleConfirmPasswordError = (event) => {
    const value = event.target.value;

    if (!value) {
      setConfirmPasswordError("Vui lòng nhập lại mật khẩu");
      return;
    }

    if (value !== password) {
      setConfirmPasswordError("Mật khẩu không khớp");
      return;
    }

    setConfirmPasswordError("");
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const isDisabled =
    userNameError ||
    emailError ||
    passwordError ||
    confirmPasswordError ||
    !userName ||
    !email ||
    !password ||
    !confirmPassword;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}>
      <Box
        sx={{
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}>
        <Box
          sx={{
            display: "flex",
            gap: "4px",
          }}>
          <Typography sx={{ fontSize: AuthFontSize }}>Họ và Tên</Typography>
          <Typography color="error" sx={{ fontSize: AuthFontSize }}>
            *
          </Typography>
        </Box>
        <TextField
          placeholder="Nhập họ và tên"
          value={userName}
          onChange={handleUserNameChange}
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
        <Box>
          <Typography color="red" sx={{ fontSize: "12px" }}>
            {userNameError}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}>
        <Box
          sx={{
            display: "flex",
            gap: "4px",
          }}>
          <Typography sx={{ fontSize: AuthFontSize }}>Email</Typography>
          <Typography color="error" sx={{ fontSize: AuthFontSize }}>
            *
          </Typography>
        </Box>
        <TextField
          placeholder="example@gmail.com"
          value={email}
          onChange={handleEmailChange}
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
        <Box>
          <Typography color="red" sx={{ fontSize: "12px" }}>
            {emailError}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: { xs: "4px", sm: "8px" },
        }}>
        <Box
          sx={{
            height: "110px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}>
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}>
            <Typography sx={{ fontSize: AuthFontSize }}>Mật khẩu</Typography>
            <Typography color="error" sx={{ fontSize: AuthFontSize }}>
              *
            </Typography>
          </Box>
          <TextField
            type={showPassword ? "text" : "password"}
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={handlePasswordChange}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end" sx={{ ml: "0px" }}>
                    <IconButton
                      onClick={handleShowPassword}
                      sx={{
                        width: "20px",
                        height: "20px",
                        color: "#333",
                      }}>
                      {showPassword ? (
                        <VisibilityIcon />
                      ) : (
                        <VisibilityOffIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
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
          <Box>
            <Typography color="red" sx={{ fontSize: "12px" }}>
              {passwordError}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            height: "110px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}>
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}>
            <Typography sx={{ fontSize: AuthFontSize }}>
              Xác nhận mật khẩu
            </Typography>
            <Typography color="error" sx={{ fontSize: AuthFontSize }}>
              *
            </Typography>
          </Box>
          <TextField
            placeholder="Nhập lại mật khẩu"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end" sx={{ ml: "0px" }}>
                    <IconButton
                      onClick={handleShowPassword}
                      sx={{
                        width: "20px",
                        height: "20px",
                        color: "#333",
                      }}>
                      {showPassword ? (
                        <VisibilityIcon />
                      ) : (
                        <VisibilityOffIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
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
          <Box>
            <Typography color="red" sx={{ fontSize: "12px" }}>
              {confirmPasswordError}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Button
        variant="contained"
        disabled={isDisabled}
        sx={{
          width: "100%",
          height: "52px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          fontSize: "16px",
          fontWeight: "bold",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
          },
          transition: "transform 0.3s, box-shadow 0.3s",
        }}>
        Đăng ký
      </Button>
    </Box>
  );
}
