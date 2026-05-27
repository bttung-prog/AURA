import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import AuthFontSize from "../../constant/AuthFontSize/AuthFontSize";

export default function ForgotPasswordForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailChange = (event) => {
    const value = event.target.value;
    setEmail(value);
    if (!value) {
      setEmailError("Vui lòng nhập email");
    } else if (!isValidEmail(value)) {
      setEmailError("Email không hợp lệ");
    } else {
      setEmailError("");
    }
  };

  const handleOtpChange = (event) => {
    const value = event.target.value;
    setOtp(value);
    if (!value) {
      setOtpError("Vui lòng nhập mã OTP");
    } else {
      setOtpError("");
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);
    if (!value) {
      setPasswordError("Vui lòng nhập mật khẩu");
    } else if (value.length < 8) {
      setPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
    } else {
      setPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (event) => {
    const value = event.target.value;
    setConfirmPassword(value);
    if (!value) {
      setConfirmPasswordError("Vui lòng xác nhận mật khẩu");
    } else if (value !== password) {
      setConfirmPasswordError("Mật khẩu không khớp");
    } else {
      setConfirmPasswordError("");
    }
  };

  const handleSubmitEmail = (event) => {
    event.preventDefault();
    if (!emailError && email) {
      setStep(2);
    }
  };

  const handleSubmitOtp = (event) => {
    event.preventDefault();
    // Giả sử OTP là 123456
    if (otp === "123456") {
      setStep(3);
    } else {
      setOtpError("Mã OTP không chính xác");
    }
  };

  const handleSubmitPassword = (event) => {
    event.preventDefault();
    if (
      !passwordError &&
      !confirmPasswordError &&
      password &&
      confirmPassword === password
    ) {
      // Thành công, chuyển về đăng nhập
      navigate("/sign-in");
    }
  };

  const textFieldSx = {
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
  };

  const formAnimationSx = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    animation: "fadeInSlide 0.4s ease-out forwards",
    "@keyframes fadeInSlide": {
      "0%": { opacity: 0, transform: "translateX(20px)" },
      "100%": { opacity: 1, transform: "translateX(0)" },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        animation: "floatInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "@keyframes floatInUp": {
          "0%": { opacity: 0, transform: "translateY(30px) scale(0.96)" },
          "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
        },
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "400px" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          backgroundColor: "rgba(10, 25, 41, 0.7)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(58, 226, 240, 0.25)",
          boxShadow: "0 0 20px 0 rgba(58, 226, 240, 0.2)",
          borderRadius: "16px",
          color: "white",
          p: { xs: "16px", sm: "32px" },
          gap: "24px",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <Typography
            variant="h1"
            fontWeight="bold"
            sx={{
              color: "rgb(58, 226, 240)",
              fontSize: { xs: "24px", sm: "32px" },
            }}
          >
            Quên Mật Khẩu
          </Typography>
          <Typography
            sx={{
              color: "rgb(163, 232, 237)",
              fontSize: AuthFontSize,
              textAlign: "center",
            }}
          >
            {step === 1 && "Nhập email của bạn để nhận mã xác thực"}
            {step === 2 && "Nhập mã xác thực (OTP: 123456) được gửi tới email"}
            {step === 3 && "Nhập mật khẩu mới cho tài khoản của bạn"}
          </Typography>
        </Box>

        {/* Body */}
        {step === 1 && (
          <Box
            component="form"
            onSubmit={handleSubmitEmail}
            sx={formAnimationSx}
          >
            <Box
              sx={{
                height: "110px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={{ fontSize: AuthFontSize }}>Email</Typography>
                <Typography color="error" sx={{ fontSize: AuthFontSize }}>
                  *
                </Typography>
              </Box>
              <TextField
                placeholder="example@gmail.com"
                value={email}
                onChange={handleEmailChange}
                sx={textFieldSx}
              />
              <Box>
                <Typography color="red" sx={{ fontSize: "12px" }}>
                  {emailError}
                </Typography>
              </Box>
            </Box>
            <Button
              type="submit"
              variant="contained"
              disabled={!!emailError || !email}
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
              Gửi mã xác thực
            </Button>
          </Box>
        )}

        {step === 2 && (
          <Box component="form" onSubmit={handleSubmitOtp} sx={formAnimationSx}>
            <Box
              sx={{
                height: "110px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={{ fontSize: AuthFontSize }}>Mã OTP</Typography>
                <Typography color="error" sx={{ fontSize: AuthFontSize }}>
                  *
                </Typography>
              </Box>
              <TextField
                placeholder="Nhập mã 6 chữ số"
                value={otp}
                onChange={handleOtpChange}
                sx={textFieldSx}
              />
              <Box>
                <Typography color="red" sx={{ fontSize: "12px" }}>
                  {otpError}
                </Typography>
              </Box>
            </Box>
            <Button
              type="submit"
              variant="contained"
              disabled={!!otpError || !otp}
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
              Xác nhận
            </Button>
            <Button
              onClick={() => setStep(1)}
              sx={{
                color: "rgb(163, 232, 237)",
                fontSize: "14px",
                textTransform: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Quay lại
            </Button>
          </Box>
        )}

        {step === 3 && (
          <Box
            component="form"
            onSubmit={handleSubmitPassword}
            sx={formAnimationSx}
          >
            <Box
              sx={{
                height: "110px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={{ fontSize: AuthFontSize }}>
                  Mật khẩu mới
                </Typography>
                <Typography color="error" sx={{ fontSize: AuthFontSize }}>
                  *
                </Typography>
              </Box>
              <TextField
                placeholder="Nhập mật khẩu mới"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end" sx={{ ml: "0px" }}>
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          sx={{
                            width: "24px",
                            height: "24px",
                            color: "rgb(58, 226, 240, 1)",
                          }}
                        >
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
                sx={textFieldSx}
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
                gap: "8px",
              }}
            >
              <Box sx={{ display: "flex", gap: "4px" }}>
                <Typography sx={{ fontSize: AuthFontSize }}>
                  Xác nhận mật khẩu
                </Typography>
                <Typography color="error" sx={{ fontSize: AuthFontSize }}>
                  *
                </Typography>
              </Box>
              <TextField
                placeholder="Xác nhận mật khẩu mới"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end" sx={{ ml: "0px" }}>
                        <IconButton
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          sx={{
                            width: "24px",
                            height: "24px",
                            color: "rgb(58, 226, 240, 1)",
                          }}
                        >
                          {showConfirmPassword ? (
                            <VisibilityIcon />
                          ) : (
                            <VisibilityOffIcon />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={textFieldSx}
              />
              <Box>
                <Typography color="red" sx={{ fontSize: "12px" }}>
                  {confirmPasswordError}
                </Typography>
              </Box>
            </Box>

            <Button
              type="submit"
              variant="contained"
              disabled={
                !!passwordError ||
                !!confirmPasswordError ||
                !password ||
                !confirmPassword
              }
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
              Đổi mật khẩu
            </Button>
          </Box>
        )}

        {/* Footer */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "4px",
            mt: "8px",
          }}
        >
          <Typography sx={{ fontSize: AuthFontSize }}>
            Đã nhớ mật khẩu?
          </Typography>
          <Link to="/sign-in" style={{ textDecoration: "none" }}>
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
              Đăng nhập ngay
            </Typography>
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
