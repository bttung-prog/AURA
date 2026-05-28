import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthFontSize from "../../../constant/AuthFontSize/AuthFontSize";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const ROLE = {
  user: "👤 Người dùng",
  doctor: "⚕️ Bác sĩ",
  clinic: "🏥 Phòng khám",
};

export default function Body() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [showRole, setShowRole] = useState(false);
  const [doctorCode, setDoctorCode] = useState("");
  const [doctorCodeError, setDoctorCodeError] = useState("");
  const [clinicCode, setClinicCode] = useState("");
  const [clinicCodeError, setClinicCodeError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    const handleClickRoleOutside = (event) => {
      if (!event.target.closest(".role-selection")) {
        setShowRole(false);
      }
    };
    document.addEventListener("mousedown", handleClickRoleOutside);
    document.addEventListener("touchstart", handleClickRoleOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickRoleOutside);
      document.removeEventListener("touchstart", handleClickRoleOutside);
    };
  }, []);

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleUserNameChange = (event) => {
    const value = event.target.value;
    setUserName(value);
    handleUserNameError(value);
  };

  const handleUserNameError = (value) => {
    if (!value) {
      setUserNameError("Vui lòng nhập họ và tên");
      return;
    }

    setUserNameError("");
  };

  const handleEmailChange = (event) => {
    const value = event.target.value;
    setEmail(value);
    handleEmailError(value);
  };

  const handleEmailError = (value) => {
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
    const value = event.target.value;
    setPassword(value);
    handlePasswordError(value);
  };

  const handlePasswordError = (value) => {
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
    const value = event.target.value;
    setConfirmPassword(value);
    handleConfirmPasswordError(value, password);
  };

  const handleConfirmPasswordError = (value, password) => {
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

  useEffect(() => {
    if (confirmPassword) {
      handleConfirmPasswordError(confirmPassword, password);
    }
  }, [password, confirmPassword]);

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSetRole = (role) => {
    setRole(role);
  };

  const handleShowRole = () => {
    setShowRole(!showRole);
  };

  const handleDoctorCodeChange = (event) => {
    const value = event.target.value;
    setDoctorCode(value);
    handleDoctorCodeError(value);
  };

  const handleDoctorCodeError = (value) => {
    if (!value) {
      setDoctorCodeError("Vui lòng nhập mã chứng chỉ hành nghề");
      return;
    }

    setDoctorCodeError("");
  };

  const handleClinicCodeChange = (event) => {
    const value = event.target.value;
    setClinicCode(value);
    handleClinicCodeError(value);
  };

  const handleClinicCodeError = (value) => {
    if (!value) {
      setClinicCodeError("Vui lòng nhập mã số thuế");
      return;
    }

    setClinicCodeError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setServerError("");
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          userName,
          email,
          password,
          role,
          doctorCode,
          clinicCode,
        },
      );
      if (response.status === 201) {
        navigate("/sign-in");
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
    userNameError ||
    emailError ||
    passwordError ||
    confirmPasswordError ||
    !userName ||
    !email ||
    !password ||
    !confirmPassword ||
    (role === "doctor" && !doctorCode) ||
    (role === "clinic" && !clinicCode) ||
    isLoading;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          height: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: "4px",
          }}
        >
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
              height: "48px",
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
          <Typography color="error" sx={{ fontSize: "12px" }}>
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
              height: "48px",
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
          <Typography color="error" sx={{ fontSize: "12px" }}>
            {emailError}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: { xs: "4px", sm: "8px" },
        }}
      >
        <Box
          sx={{
            height: "110px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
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
                        color: "rgba(58, 226, 240, 1)",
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
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "48px",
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
            <Typography color="error" sx={{ fontSize: "12px" }}>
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
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
            <Typography sx={{ fontSize: AuthFontSize }}>
              Xác nhận mật khẩu
            </Typography>
            <Typography color="error" sx={{ fontSize: AuthFontSize }}>
              *
            </Typography>
          </Box>
          <TextField
            type={showPassword ? "text" : "password"}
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
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "48px",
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
            <Typography color="error" sx={{ fontSize: "12px" }}>
              {confirmPasswordError}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box
        className="role-selection"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          mb: "12px",
          position: "relative",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: "4px",
          }}
        >
          <Typography sx={{ fontSize: AuthFontSize }}>Vai trò</Typography>
          <Typography color="error" sx={{ fontSize: AuthFontSize }}>
            *
          </Typography>
        </Box>
        <Box onClick={handleShowRole}>
          <Button
            variant="contained"
            sx={{
              width: "100%",
              borderRadius: "12px",
              color: "black",
              backgroundColor: "white",
              fontSize: "16px",
              fontWeight: "bold",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
              },
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
          >
            {ROLE[role]}
          </Button>
        </Box>
        {showRole && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              position: "absolute",
              bottom: "65%",
              left: 0,
              right: 0,
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
              zIndex: "999",
              gap: "8px",
            }}
          >
            <Button
              variant="contained"
              onClick={() => {
                handleSetRole("user");
                handleShowRole();
              }}
              sx={{
                width: "100%",
                color: "black",
                background:
                  role === "user"
                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    : "white",
                fontSize: "16px",
                fontWeight: "bold",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
                },
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              👤 Người dùng
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                handleSetRole("doctor");
                handleShowRole();
              }}
              sx={{
                width: "100%",
                color: "black",
                background:
                  role === "doctor"
                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    : "white",
                fontSize: "16px",
                fontWeight: "bold",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
                },
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              ⚕️ Bác sĩ
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                handleSetRole("clinic");
                handleShowRole();
              }}
              sx={{
                width: "100%",
                color: "black",
                background:
                  role === "clinic"
                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    : "white",
                fontSize: "16px",
                fontWeight: "bold",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
                },
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              🏥 Phòng khám
            </Button>
          </Box>
        )}
      </Box>
      {role === "doctor" && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            mb: "8px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
            <Typography sx={{ fontSize: AuthFontSize }}>
              Chứng chỉ hành nghề
            </Typography>
            <Typography color="error" sx={{ fontSize: AuthFontSize }}>
              *
            </Typography>
          </Box>
          <TextField
            placeholder="Nhập mã chứng chỉ hành nghề"
            value={doctorCode}
            onChange={handleDoctorCodeChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "48px",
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
            <Typography color="error" sx={{ fontSize: "12px" }}>
              {doctorCodeError}
            </Typography>
          </Box>
        </Box>
      )}
      {role === "clinic" && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            mb: "8px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "4px",
            }}
          >
            <Typography sx={{ fontSize: AuthFontSize }}>Mã số thuế</Typography>
            <Typography color="error" sx={{ fontSize: AuthFontSize }}>
              *
            </Typography>
          </Box>
          <TextField
            placeholder="Nhập mã số thuế"
            value={clinicCode}
            onChange={handleClinicCodeChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "48px",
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
            <Typography color="error" sx={{ fontSize: "12px" }}>
              {clinicCodeError}
            </Typography>
          </Box>
        </Box>
      )}
      {serverError && (
        <Typography
          color="error"
          sx={{ fontSize: "14px", textAlign: "center", mb: "8px" }}
        >
          {serverError}
        </Typography>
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
        {isLoading ? "Đang xử lý..." : "Đăng ký"}
      </Button>
    </Box>
  );
}
