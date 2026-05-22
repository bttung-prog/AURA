import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import UpdateInfo from "./UpdateInfo/UpdateInfo";
import ChangePassword from "./ChangePassword/ChangePassword";
import ChangeImage from "./ChangeImage/ChangeImage";

export default function Profile() {
  const [updateInfo, setUpdateInfo] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const [changeImage, setChangeImage] = useState(false);

  const user = {
    name: "Hà Văn Quốc Bảo",
    email: "fake@gmail.com",
    phoneNumber: "0123456789",
    dateOfBirth: "01/01/2000",
    gender: "Nam",
    address: "123 Đường ABC, Quận 1, TP.HCM",
  };

  return (
    <>
      <Helmet>
        <title>Thông tin cá nhân</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          px: { xs: "0px", sm: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", sm: "800px" },
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: "black",
              fontWeight: "bold",
              fontSize: { xs: "15px", sm: "24px" },
            }}
          >
            Thông tin cá nhân
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              borderRadius: "8px",
              backgroundColor: "white",
              boxShadow: "0 8px 24px rgb(28, 30, 33, 0.2)",
              gap: "16px",
              p: "16px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: "16px",
              }}
            >
              <Avatar
                sx={{
                  width: { xs: "40px", sm: "70px" },
                  height: { xs: "40px", sm: "70px" },
                  fontSize: { xs: "20px", sm: "40px" },
                  backgroundColor: "rgb(83, 82, 237)",
                  color: "white",
                }}
              >
                H
              </Avatar>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  sx={{
                    color: "black",
                    fontWeight: "bold",
                    fontSize: { xs: "14px", sm: "16px" },
                  }}
                >
                  Username
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "14px", sm: "16px" },
                  }}
                >
                  Email
                </Typography>
                <Typography
                  onClick={() => setChangeImage(true)}
                  sx={{
                    color: "rgb(83, 82, 237)",
                    fontWeight: "bold",
                    fontSize: { xs: "14px", sm: "16px" },
                    cursor: "pointer",
                    "&:hover": {
                      color: "rgba(0, 0, 241, 1)",
                    },
                  }}
                >
                  Thay đổi ảnh đại diện
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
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
                    value={user.name}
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
                    value="0123456789"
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
                  width: "100%",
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
                  value={user.email}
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
                    value={user.dateOfBirth}
                    slotProps={{
                      input: {
                        readOnly: true,
                        endAdornment: (
                          <CalendarMonthOutlinedIcon
                            sx={{
                              color: "#bdbdbd",
                              cursor: "pointer",
                            }}
                          />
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
                    Giới tính
                  </Typography>
                  <TextField
                    value="Nam"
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
                        cursor: "default",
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
                  Địa chỉ
                </Typography>
                <TextField
                  multiline
                  rows={4}
                  value={user.address}
                  slotProps={{
                    input: {
                      readOnly: true,
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "100px",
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
                  height: "40px",
                  display: "flex",
                  gap: 2,
                }}
              >
                <Button
                  onClick={() => setUpdateInfo(true)}
                  variant="contained"
                  size="medium"
                  sx={{
                    backgroundColor: "rgb(83, 82, 237)",
                    fontWeight: "bold",
                  }}
                >
                  Cập nhật thông tin
                </Button>
                <Button
                  onClick={() => setChangePassword(true)}
                  variant="contained"
                  size="medium"
                  sx={{
                    fontWeight: "bold",
                    backgroundColor: "rgba(4, 123, 66, 1)",
                  }}
                >
                  Đổi mật khẩu
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      {updateInfo && <UpdateInfo setUpdateInfo={setUpdateInfo} />}
      {changePassword && (
        <ChangePassword setChangePassword={setChangePassword} />
      )}
      {changeImage && <ChangeImage setChangeImage={setChangeImage} />}
    </>
  );
}
