import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import retinalImage from "../../../../../../assets/background.png";

export default function Detail({ image, setSelectedImage }) {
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
          height: "500px",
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
            backgroundColor: "rgb(255, 255, 250)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Chi tiết hình ảnh
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setSelectedImage(null)}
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
            height: { xs: "128px", sm: "256px" },
            flexShrink: 0,
            backgroundImage: `url(${retinalImage})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "16px",
          }}
        ></Box>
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
              Mã hình ảnh
            </Typography>
            <TextField
              value={image.id}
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
              Tên tệp
            </Typography>
            <TextField
              value={image.fileName}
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
              Bệnh nhân
            </Typography>
            <TextField
              value={image.patientName}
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
              Ngày tải lên
            </Typography>
            <TextField
              value={image.uploadDate}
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
            Ngày tạo
          </Typography>
          <TextField
            value={image.createDate}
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
        {image.status === true && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              backgroundColor: "#f4f9fd",
              border: "1px solid #d0e3f5",
              borderRadius: "8px",
              p: "16px",
              mt: "4px",
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: "18px",
                color: "#004ba0",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                mb: "4px",
              }}
            >
              📊 Kết Quả Phân Tích AI
            </Typography>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#666", mb: "4px" }}>
                Mức Độ Rủi Ro
              </Typography>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "16px", color: "#222" }}
              >
                {image.riskLevel}
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#666", mb: "4px" }}>
                Độ Tin Cậy
              </Typography>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "16px", color: "#222" }}
              >
                {image.confidence}
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#666", mb: "4px" }}>
                Phân Tích Chi Tiết
              </Typography>
              <Typography sx={{ fontSize: "16px", color: "#222" }}>
                {image.detailedAnalysis}
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
