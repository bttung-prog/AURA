import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Service() {
  const [selectedService, setSelectedService] = useState(null);

  const handleSelectService = (index) => {
    setSelectedService(index);
  };

  const services = [
    {
      name: "Khám mắt cơ bản",
      price: "200K",
      priceDescription: "/tháng",
      description: "Khám mắt cơ bản",
      limit: "10 ảnh/tháng",
      duration: "30 ngày",
    },
    {
      name: "Khám mắt nâng cao",
      price: "500K",
      priceDescription: "/tháng",
      description: "Khám mắt nâng cao",
      limit: "30 ảnh/tháng",
      duration: "30 ngày",
    },
    {
      name: "Khám mắt toàn diện",
      price: "1000K",
      priceDescription: "/tháng",
      description: "Khám mắt toàn diện",
      limit: "60 ảnh/tháng",
      duration: "30 ngày",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Dịch vụ</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          px: { xs: "0px", sm: "48px" },
          py: "16px",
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
          Gói dịch vụ
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: "32px", sm: "64px" },
          }}
        >
          {services.map((service, index) => (
            <Box
              onClick={() => handleSelectService(index)}
              key={index}
              sx={{
                width: { xs: "100%", sm: "325px" },
                height: "320px",
                display: "flex",
                flexDirection: "column",
                border: "1px solid #eee",
                borderRadius: "16px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                gap: "24px",
                p: "8px",
                "&: hover": {
                  scale: "1.01",
                  transition: "all 0.3s ease-in-out",
                  boxShadow: "0 16px 32px rgba(0,0,0,0.12)",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  borderBottom: "1px solid #eee",
                  borderRadius: "16px",
                  backgroundColor:
                    selectedService === index ? "rgb(83, 82, 237)" : "white",
                  p: "16px",
                  gap: "8px",
                }}
              >
                <Typography
                  sx={{
                    color: selectedService === index ? "white" : "black",
                    fontSize: { xs: "14px", sm: "20px" },
                    fontWeight: "bold",
                  }}
                >
                  {service.name}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Typography
                    sx={{
                      color: selectedService === index ? "white" : "black",
                      fontSize: { xs: "14px", sm: "20px" },
                      fontWeight: "bold",
                    }}
                  >
                    {service.price}
                  </Typography>
                  <Typography
                    sx={{
                      color: selectedService === index ? "white" : "black",
                      fontSize: { xs: "10px", sm: "14px" },
                    }}
                  >
                    {service.priceDescription}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "14px" },
                  }}
                >
                  {service.description}
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "14px" },
                  }}
                >
                  ✓ {service.limit}
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: { xs: "12px", sm: "14px" },
                  }}
                >
                  ✓ Thời hạn: {service.duration}
                </Typography>
              </Box>
              <Button
                variant="contained"
                sx={{
                  height: { xs: "40px", sm: "auto" },
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "medium",
                  backgroundColor: "rgb(83, 82, 237)",
                  mt: "auto",
                  "&:hover": {
                    backgroundColor: "rgb(72, 52, 212)",
                  },
                }}
              >
                Thanh toán ngay
              </Button>
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            height: "250px",
            display: "flex",
            flexDirection: "column",
            borderRadius: "16px",
            backgroundColor: "white",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            p: "24px",
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontSize: { xs: "16px", sm: "24px" },
              fontWeight: "bold",
            }}
          >
            Lịch sử thanh toán
          </Typography>
        </Box>
      </Box>
    </>
  );
}
