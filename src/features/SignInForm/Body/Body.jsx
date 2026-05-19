import { useState } from "react";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function Body() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    handleEmailError(event);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    handlePasswordError(event);
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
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

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const isDisabled = emailError || passwordError || !email || !password;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}>
      <Box
        sx={{
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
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
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}>
        <Box sx={{ display: "flex", gap: "4px" }}>
          <Typography sx={{ fontSize: AuthFontSize }}>Mật khẩu</Typography>
          <Typography color="error" sx={{ fontSize: AuthFontSize }}>
            *
          </Typography>
        </Box>
        <TextField
          placeholder="Nhập mật khẩu"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={handlePasswordChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end" sx={{ ml: "0px" }}>
                  <IconButton
                    onClick={handleShowPassword}
                    sx={{
                      width: "24px",
                      height: "24px",
                      color: "#333",
                    }}>
                    {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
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
          display: "flex",
          justifyContent: "space-between",
        }}>
        <FormControlLabel
          control={
            <Checkbox
              sx={{
                width: "18px",
                height: "18px",
                "& .MuiSvgIcon-root": {
                  width: "18px",
                  height: "18px",
                },
                "&.Mui-checked": {
                  color: "#1871D0",
                },
              }}
            />
          }
          label="Nhớ tài khoản này"
          sx={{
            gap: "4px",
            margin: 0,
            "& .MuiTypography-root": {
              fontSize: { xs: "13px", sm: "15px" },
            },
            "&:hover .MuiCheckbox-root": {
              color: "#1565c0",
            },
          }}
        />
        <Typography
          sx={{
            fontSize: AuthFontSize,
            color: "#1871D0",
            cursor: "pointer",
            "&:hover": {
              textDecoration: "underline",
              color: "#764ba2",
            },
            transition: "color 0.2s",
          }}>
          Quên mật khẩu
        </Typography>
      </Box>
      <Button
        type="submit"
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
        Đăng nhập
      </Button>
    </Box>
  );
}
