import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import TextField from "@mui/material/TextField";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

export default function UpdateInfo({ setUpdateInfo }) {
  const [genderOpen, setGenderOpen] = useState(false);
  const [selectedGender, setSelectedGender] = useState("-- Chọn giới tính --");

  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const handleGenderOpen = () => {
    setGenderOpen(!genderOpen);
  };

  const handleGenderSelect = (value) => {
    setSelectedGender(value);
    setGenderOpen(false);
  };

  const handleOpenDatePicker = () => {
    setOpenDatePicker(!openDatePicker);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".gender-select")) {
        setGenderOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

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
            Cập nhật thông tin cá nhân
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setUpdateInfo(false)}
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
              Họ và tên
            </Typography>
            <TextField
              placeholder="Nhập họ và tên"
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
              placeholder="Nhập số điện thoại"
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
              position: "relative",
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
              value={
                selectedDate
                  ? selectedDate.format("DD/MM/YYYY")
                  : "-- Chọn ngày sinh --"
              }
              slotProps={{
                input: {
                  readOnly: true,
                  endAdornment: (
                    <ButtonBase onClick={handleOpenDatePicker}>
                      <CalendarMonthOutlinedIcon
                        sx={{
                          color: "#bdbdbd",
                          cursor: "pointer",
                        }}
                      />
                    </ButtonBase>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "52px",
                  borderRadius: "12px",
                  cursor: "default",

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
            {openDatePicker && (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  value={selectedDate}
                  onChange={(date) => setSelectedDate(date)}
                  sx={{
                    position: "absolute",
                    top: "85px",
                    right: { sm: "-60px" },
                    transform: "scale(0.8)",
                    transformOrigin: "top left",
                    backgroundColor: "white",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    borderRadius: 2,
                    zIndex: 1001,

                    "& .MuiPickersCalendarHeader-label": {
                      color: "primary.dark",
                      fontWeight: "bold",
                    },

                    "& .MuiSvgIcon-root": {
                      color: "primary.dark",
                    },

                    "& .MuiDayCalendar-weekDayLabel": {
                      color: "black",
                      fontWeight: "bold",
                    },

                    "& .MuiPickerDay-root": {
                      color: "black !important",
                    },

                    "& .MuiPickerDay-today": {
                      border: "2px solid",
                      borderColor: "primary.dark",
                    },

                    "& .Mui-selected": {
                      backgroundColor: "primary.dark",
                      color: "white !important",
                    },

                    "& .MuiYearCalendar-root": {
                      color: "black",
                    },
                  }}
                />
              </LocalizationProvider>
            )}
          </Box>
          <Box
            sx={{
              width: "50%",
              display: "flex",
              flexDirection: "column",
              position: "relative",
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
              className="gender-select"
              onClick={handleGenderOpen}
              value={selectedGender}
              slotProps={{
                input: {
                  readOnly: true,
                  endAdornment: genderOpen ? (
                    <KeyboardArrowUpOutlinedIcon
                      sx={{
                        color: "#bdbdbd",
                      }}
                    />
                  ) : (
                    <KeyboardArrowDownOutlinedIcon
                      sx={{
                        color: "#bdbdbd",
                      }}
                    />
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "52px",
                  borderRadius: "12px",
                  cursor: "default",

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
            {genderOpen && (
              <Box
                sx={{
                  position: "absolute",
                  top: "100%",
                  left: "8px",
                  right: "8px",
                  zIndex: 9999,
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "white",
                  gap: "4px",
                }}
              >
                <Typography
                  onMouseDown={() => handleGenderSelect("Nam")}
                  sx={{
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "black",
                    px: "16px",
                    cursor: "default",
                    "&:hover": {
                      backgroundColor: "rgb(83, 82, 237)",
                      color: "white",
                    },
                  }}
                >
                  Nam
                </Typography>
                <Typography
                  onMouseDown={() => handleGenderSelect("Nữ")}
                  sx={{
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "black",
                    px: "16px",
                    cursor: "default",
                    "&:hover": {
                      backgroundColor: "rgb(83, 82, 237)",
                      color: "white",
                    },
                  }}
                >
                  Nữ
                </Typography>
                <Typography
                  onMouseDown={() => handleGenderSelect("Khác")}
                  sx={{
                    fontSize: { xs: "14px", sm: "16px" },
                    color: "black",
                    px: "16px",
                    cursor: "default",
                    "&:hover": {
                      backgroundColor: "rgb(83, 82, 237)",
                      color: "white",
                    },
                  }}
                >
                  Khác
                </Typography>
              </Box>
            )}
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
            placeholder="Nhập địa chỉ"
            multiline
            rows={4}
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
            width: "100%",
            display: "flex",
            gap: "16px",
          }}
        >
          <Button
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
            onClick={() => setUpdateInfo(false)}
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
