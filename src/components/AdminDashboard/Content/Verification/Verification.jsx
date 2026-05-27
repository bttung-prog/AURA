import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import RefreshIcon from "@mui/icons-material/Refresh";
import Row from "./Row/Row";

export default function Verification() {
  const verificationAccounts = [
    {
      email: "[EMAIL_ADDRESS]",
      name: "Nguyễn Văn A",
      role: "Bác sĩ",
      date: "2022-01-01",
    },
    {
      email: "[EMAIL_ADDRESS]",
      name: "Trần Thị B",
      role: "Người dùng",
      date: "2022-01-02",
    },
    {
      email: "[EMAIL_ADDRESS]",
      name: "Lê Văn C",
      role: "Bác sĩ",
      date: "2022-01-03",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Yêu cầu xác thực</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "4px", md: "48px" },
          py: "16px",
          gap: "16px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: "8px", sm: "0px" },
            mb: "8px",
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Tài khoản chưa được xác thực
          </Typography>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            sx={{
              backgroundColor: "#6772e5",
              textTransform: "none",
              borderRadius: "8px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#5469d4",
                boxShadow: "none",
              },
            }}
          >
            Làm mới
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
                width: { xs: "120px", sm: "200px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Email
            </Typography>
            <Typography
              sx={{
                width: { xs: "70px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Họ tên
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Loại tài khoản
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Ngày đăng ký
            </Typography>
            <Typography
              sx={{
                width: { xs: "150px", sm: "200px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành Động
            </Typography>
          </Box>
          {verificationAccounts.map((verificationAccount, index) => (
            <Row key={index} verificationAccount={verificationAccount} />
          ))}
        </Box>
      </Box>
    </>
  );
}
