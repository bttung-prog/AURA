import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  Button,
} from "@mui/material";

import { Helmet } from "react-helmet-async";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

import dayjs from "dayjs";

export default function ExportReport() {
  return (
    <>
      <Helmet>
        <title>Xuất báo cáo</title>
      </Helmet>
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          backgroundColor: "#F5F5F5",
          p: { xs: "4px", sm: "24px" },
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "white",
            borderRadius: { sm: "16px" },
            border: "1px solid #E5E7EB",
            p: { xs: "16px", sm: "32px" },
            gap: { xs: "16px", sm: "32px" },
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
              color: "#1F2937",
            }}
          >
            Xuất báo cáo
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "14px", sm: "16px" },
                fontWeight: "bold",
                color: "#374151",
              }}
            >
              Loại báo cáo *
            </Typography>
            <FormControl fullWidth>
              <Select
                displayEmpty
                defaultValue=""
                sx={{
                  height: "48px",
                  borderRadius: "8px",
                  color: "black",

                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#D1D5DB",
                  },

                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "black",
                  },

                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "black",
                    borderWidth: "2px",
                  },
                }}
              >
                <MenuItem value="">Chọn loại báo cáo</MenuItem>
                <MenuItem value="risk-analysis">Phân tích rủi ro</MenuItem>
                <MenuItem value="image-statistics">Thống kê ảnh</MenuItem>
                <MenuItem value="revenue-report">Báo cáo doanh thu</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: "12px",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "14px", sm: "16px" },
                  fontWeight: "bold",
                  color: "#374151",
                }}
              >
                Từ ngày *
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  format="DD-MM-YYYY"
                  slotProps={{
                    textField: {
                      sx: {
                        "& .MuiPickersInputBase-root": {
                          height: "48px",
                          borderRadius: "8px",

                          "& .MuiPickersOutlinedInput-notchedOutline": {
                            borderColor: "#D1D5DB",
                          },

                          "&:hover .MuiPickersOutlinedInput-notchedOutline": {
                            borderColor: "black",
                          },

                          "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline":
                            {
                              borderColor: "#000 !important",
                              borderWidth: "2px",
                            },

                          "& .MuiPickersSectionList-root": {
                            height: "48px",
                            color: "black",
                            display: "flex",
                            alignItems: "center",
                          },

                          "& .MuiSvgIcon-root": {
                            color: "black",
                          },
                        },
                      },
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "14px", sm: "16px" },
                  fontWeight: "bold",
                  color: "#374151",
                }}
              >
                Đến ngày *
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  maxDate={dayjs()}
                  format="DD-MM-YYYY"
                  slotProps={{
                    textField: {
                      sx: {
                        "& .MuiPickersInputBase-root": {
                          height: "48px",
                          borderRadius: "8px",

                          "& .MuiPickersOutlinedInput-notchedOutline": {
                            borderColor: "#D1D5DB",
                          },

                          "&:hover .MuiPickersOutlinedInput-notchedOutline": {
                            borderColor: "black",
                          },

                          "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline":
                            {
                              borderColor: "#000 !important",
                              borderWidth: "2px",
                            },

                          "& .MuiPickersSectionList-root": {
                            height: "48px",
                            color: "black",
                            display: "flex",
                            alignItems: "center",
                          },

                          "& .MuiSvgIcon-root": {
                            color: "black",
                          },
                        },
                      },
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "14px", sm: "16px" },
                fontWeight: "bold",
                color: "#374151",
              }}
            >
              Định dạng xuất *
            </Typography>
            <RadioGroup defaultValue="pdf">
              <FormControlLabel
                value="pdf"
                control={
                  <Radio
                    sx={{
                      color: "#D1D5DB",

                      "&:hover": {
                        backgroundColor: "rgb(83, 82, 237, 0.1)",
                      },

                      "&.Mui-checked": {
                        color: "rgb(83, 82, 237)",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "16px" },
                      color: "#1F2937",
                    }}
                  >
                    PDF
                  </Typography>
                }
              />
            </RadioGroup>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "14px", sm: "16px" },
                fontWeight: "bold",
                color: "#374151",
              }}
            >
              Bộ lọc bổ sung
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: "#D1D5DB",

                      "&.Mui-checked": {
                        color: "rgb(83, 82, 237)",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "16px" },
                      color: "#1F2937",
                    }}
                  >
                    Bao gồm hình ảnh
                  </Typography>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: "#D1D5DB",

                      "&.Mui-checked": {
                        color: "rgb(83, 82, 237)",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "16px" },
                      color: "#1F2937",
                    }}
                  >
                    Bao gồm chú thích
                  </Typography>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: "#D1D5DB",

                      "&.Mui-checked": {
                        color: "rgb(83, 82, 237)",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "16px" },
                      color: "#1F2937",
                    }}
                  >
                    Bao gồm thống kê chi tiết
                  </Typography>
                }
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="contained"
              startIcon={<FileDownloadIcon />}
              sx={{
                height: "48px",
                px: "28px",
                borderRadius: "12px",
                backgroundColor: "rgb(83, 82, 237)",
                textTransform: "none",
                fontSize: { xs: "14px", sm: "16px" },
                fontWeight: "bold",

                "&:hover": {
                  opacity: 0.9,
                },
              }}
            >
              Xuất báo cáo
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
}
