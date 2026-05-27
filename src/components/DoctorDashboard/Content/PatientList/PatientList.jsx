import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Row from "./Row/Row";

export default function PatientList() {
  const patients = [
    {
      id: "#BN001",
      name: "Nguyễn Văn A",
      age: "25",
      gender: "Nam",
      phone: "0123456789",
      date: "01/01/2022",
      status: false,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: true,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: true,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: true,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: true,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: true,
    },
    {
      id: "#BN002",
      name: "Trần Thị B",
      age: "26",
      gender: "Nữ",
      phone: "0123456790",
      date: "02/01/2022",
      status: false,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Danh sách bệnh nhân phụ trách</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "4px", sm: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: "8px", sm: "0px" },
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Danh sách bệnh nhân phụ trách
          </Typography>
          <TextField
            id="search-task"
            placeholder="Tìm kiếm bệnh nhân"
            variant="outlined"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{ pointerEvents: "none" }}
                  >
                    🔍
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                width: "240px",
                height: "36px",
                borderRadius: "16px",
                boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
                backgroundColor: "rgba(245, 246, 250, 0.5)",
                "& fieldset": {
                  borderColor: "gray",
                },

                "&:hover fieldset": {
                  borderColor: "black",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "black",
                },
              },

              "& input": {
                color: "black",
              },

              "& .MuiInputLabel-root": {
                color: "gray",
              },

              "& .MuiInputLabel-root.MuiInputLabel-shrink": {
                color: "black",
              },
            }}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            overflowX: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "flex-start", sm: "center" },
            color: "black",
          }}
        >
          <Box
            sx={{
              height: "45px",
              display: "flex",
              alignItems: "center",
              border: "0.5px solid #e0e0e0",
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
              backgroundColor: "rgb(245, 246, 250)",
              color: "black",
              px: { xs: "4px", sm: "24px" },
            }}
          >
            <Typography
              sx={{
                width: { xs: "60px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Mã BN
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Họ tên
            </Typography>
            <Typography
              sx={{
                width: { xs: "40px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tuổi
            </Typography>
            <Typography
              sx={{
                width: { xs: "60px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Giới tính
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Điện thoại
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày khám
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Trạng thái
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành động
            </Typography>
          </Box>
          {patients.map((patient, index) => (
            <Row key={index} patient={patient} />
          ))}
        </Box>
      </Box>
    </>
  );
}
