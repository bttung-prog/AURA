import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import UpdateInfo from "./UpdateInfo/UpdateInfo";
import ChangePassword from "./ChangePassword/ChangePassword";

export default function Profile() {
  const [updateInfo, setUpdateInfo] = useState(false);
  const [changePassword, setChangePassword] = useState(false);

  const clinic = {
    name: "Phòng khám Đa khoa Quốc Tế Hà Nội",
    taxId: "0103008404",
    phoneNumber: "024 3829 3482",
    email: "[EMAIL_ADDRESS]",
    website: "https://www.hanoiinternationalclinic.com/vi/",
    address: "12 Nguyễn Trường Tộ, Ba Đình, Hà Nội",
    status: true,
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
          px: { xs: "4px", sm: "48px" },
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
            Thông tin phòng khám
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
                    Tên phòng khám
                  </Typography>
                  <TextField
                    value={clinic.name}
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
                    Mã số thuế
                  </Typography>
                  <TextField
                    value={clinic.taxId}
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
                  value={clinic.email}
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
                    Số điện thoại
                  </Typography>
                  <TextField
                    value={clinic.phoneNumber}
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
                    Website
                  </Typography>
                  <TextField
                    value={clinic.website}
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
                  value={clinic.address}
                  multiline
                  rows={3}
                  slotProps={{
                    input: {
                      readOnly: true,
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "90px",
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
                <Box
                  sx={{
                    width: { xs: "90px", sm: "150px" },
                    display: "flex",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: "12px", sm: "14px", md: "16px" },
                      color: "white",
                      backgroundColor:
                        clinic.status === true ? "#2e7d32" : "#d32f2f",
                      px: { xs: "4px", sm: "12px" },
                      borderRadius: "24px",
                    }}
                  >
                    {clinic.status === true ? "Đã xác minh" : "Chưa xác minh"}
                  </Typography>
                </Box>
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
    </>
  );
}
