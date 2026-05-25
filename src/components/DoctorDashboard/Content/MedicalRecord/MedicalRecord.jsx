import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Row from "./Row/Row";

export default function MedicalRecord() {
  const records = [
    {
      recordID: "#BA001",
      patientID: "#BN001",
      name: "Nguyễn Văn A",
      age: "25",
      gender: "Nam",
      date: "01/01/2022",
      description: "-",
      status: "Đã phân tích",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Danh sách bệnh án</title>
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
            Danh sách bệnh án
          </Typography>
          <Button
            variant="contained"
            sx={{
              width: { xs: "100%", sm: "125px" },
              height: { xs: "40px", sm: "auto" },
              fontSize: { xs: "13px", sm: "16px" },
              fontWeight: "medium",
              backgroundColor: "rgb(83, 82, 237)",
              "&:hover": {
                backgroundColor: "rgb(72, 52, 212)",
              },
            }}
          >
            🔃 Làm mới
          </Button>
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
                width: { xs: "80px", sm: "100px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Mã bệnh án
            </Typography>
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
              Họ và tên
            </Typography>
            <Typography
              sx={{
                width: { xs: "40px", sm: "50px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tuổi
            </Typography>
            <Typography
              sx={{
                width: { xs: "60px", sm: "90px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Giới tính
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày tạo
            </Typography>
            <Typography
              sx={{
                width: { xs: "120px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Mô tả
            </Typography>
            <Typography
              sx={{
                width: { xs: "90px", sm: "150px" },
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
          {records.map((record, index) => (
            <Row key={index} record={record} />
          ))}
        </Box>
      </Box>
    </>
  );
}
