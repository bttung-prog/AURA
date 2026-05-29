import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Row from "./Row/Row";

export default function Statistic() {
  const accounts = [
    {
      email: "nguyentuan1@gmail.com",
      name: "Nguyễn Tuấn",
      role: "Người dùng",
      createdAt: "01/01/2026",
      isVerify: true,
      isLock: false,
      reason: "-",
    },
    {
      email: "nguyentuan2@gmail.com",
      name: "Nguyễn Trung",
      role: "Bác sĩ",
      createdAt: "02/01/2026",
      isVerify: false,
      isLock: false,
      reason: "-",
    },
    {
      email: "nguyentuan3@gmail.com",
      name: "Nguyễn Văn Nam",
      role: "Phòng khám",
      createdAt: "03/01/2026",
      isVerify: true,
      isLock: true,
      reason: "hacker",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Thống kê</title>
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
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(auto-fit, minmax(300px, 1fr))",
            },
            gap: "24px",
          }}
        >
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgb(83, 82, 237)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng người dùng
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              10
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(7, 150, 33, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng bác sĩ
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              5
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(222, 100, 8, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng phòng khám
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              2
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(190, 5, 104, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Tổng hình ảnh
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              34
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(10, 158, 169, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Chờ xác thực
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              borderLeft: "5px solid rgba(43, 108, 55, 1)",
              boxShadow: "rgba(59, 90, 229, 0.1) 0px 8px 24px",
              borderRadius: "12px",
              gap: "8px",
              p: "24px",
              "&:hover": {
                transform: "scale(1.03)",
                transition: "transform 0.2s ease-in-out",
              },
            }}
          >
            <Typography
              sx={{
                color: "black",
                fontSize: { xs: "16px", sm: "24px" },
              }}
            >
              Doanh thu
            </Typography>
            <Typography
              sx={{
                color: "#3b5ae5ff",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              340.000 ₫
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Người dùng gần đây
          </Typography>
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
                  width: { xs: "150px", sm: "250px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Email
              </Typography>
              <Typography
                sx={{
                  width: { xs: "80px", sm: "180px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Vai Trò
              </Typography>
              <Typography
                sx={{
                  width: { xs: "100px", sm: "200px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Ngày Đăng Ký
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
                  width: { xs: "70px", sm: "120px" },
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  fontWeight: "bold",
                }}
              >
                Hành động
              </Typography>
            </Box>
            {accounts.map((account, index) => (
              <Row key={index} account={account} />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}
