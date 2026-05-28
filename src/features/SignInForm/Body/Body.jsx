import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../../context/AuthContext";
import CircularProgress from "@mui/material/CircularProgress";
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
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signin",
        {
          email,
          password,
        },
      );

      if (response.status === 200) {
        const { token, user } = response.data;
        login(user, token);
        navigate(`/${user.role}`);
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Đã xảy ra lỗi. Vui lòng thử lại.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled =
    emailError || passwordError || !email || !password || isLoading;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <Box
        sx={{
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: "4px",
          }}
        >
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
                border: "2px solid rgba(58, 226, 240, 0.5)",
                transition: "all 0.3s ease",
              },

              "&:hover fieldset": {
                borderColor: "rgba(58, 226, 240, 0.8)",
              },

              "&.Mui-focused fieldset": {
                borderColor: "rgba(58, 226, 240, 1)",
              },
            },

            "& .MuiInputBase-input": {
              height: "100%",
              boxSizing: "border-box",
            },

            "& .MuiInputBase-input::placeholder": {
              color: "rgba(255, 255, 255, 0.6)",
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
        }}
      >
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
                      color: "rgb(58, 226, 240, 1)",
                    }}
                  >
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
                border: "2px solid rgba(58, 226, 240, 0.4)",
                transition: "all 0.3s ease",
              },

              "&:hover fieldset": {
                borderColor: "rgba(58, 226, 240, 0.8)",
              },

              "&.Mui-focused fieldset": {
                borderColor: "rgba(58, 226, 240, 1)",
              },
            },

            "& .MuiInputBase-input": {
              height: "100%",
              boxSizing: "border-box",
              color: "white",
            },

            "& .MuiInputBase-input::placeholder": {
              color: "rgba(255, 255, 255, 0.6)",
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
        }}
      >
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
                  color: "rgb(58, 226, 240)",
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
              color: "rgb(163, 232, 237)",
            },
          }}
        />
        <Link to="/forgot-password" style={{ textDecoration: "none" }}>
          <Typography
            sx={{
              fontSize: AuthFontSize,
              color: "rgb(58, 226, 240)",
              cursor: "pointer",
              "&:hover": {
                textDecoration: "underline",
                color: "rgb(163, 232, 237)",
              },
              transition: "color 0.2s",
            }}
          >
            Quên mật khẩu
          </Typography>
        </Link>
      </Box>

      {serverError && (
        <Box>
          <Typography
            color="red"
            sx={{ fontSize: "14px", textAlign: "center" }}
          >
            {serverError}
          </Typography>
        </Box>
      )}

      <Button
        type="submit"
        variant="contained"
        disabled={isDisabled}
        sx={{
          width: "100%",
          height: "52px",
          borderRadius: "12px",
          backgroundColor: "#1976D2",
          color: "white",
          fontSize: "16px",
          fontWeight: "bold",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
          },
          transition: "transform 0.3s, box-shadow 0.3s",
          "&.Mui-disabled": {
            backgroundColor: "#1976D2",
            color: "white",
            opacity: 0.5,
          },
        }}
      >
        Đăng nhập
        {isLoading && (
          <CircularProgress
            size={24}
            sx={{
              color: "white",
              position: "absolute",
              top: "50%",
              left: "50%",
              marginTop: "-12px",
              marginLeft: "-12px",
            }}
          />
        )}
      </Button>
    </Box>
  );
}
