import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Clinic() {
  const clinics = [
    {
      name: "Phòng khám 1",
      address: "123 Đường A,Quận 1, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "[EMAIL_ADDRESS]",
    },
    {
      name: "Phòng khám 2",
      address: "123 Đường B,Quận 2, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "[EMAIL_ADDRESS]",
    },
    {
      name: "Phòng khám 3",
      address: "123 Đường C,Quận 3, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "[EMAIL_ADDRESS]",
    },
    {
      name: "Phòng khám 4",
      address: "123 Đường C,Quận 3, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "[EMAIL_ADDRESS]",
    },
    {
      name: "Phòng khám 5",
      address: "123 Đường C,Quận 3, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "[EMAIL_ADDRESS]",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Phòng khám</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          p: "24px",
          gap: "16px",
        }}
      >
        <Typography
          sx={{
            color: "black",
            fontSize: { xs: "16px", sm: "24px" },
            fontWeight: "bold",
            px: { xs: "0px", sm: "48px" },
          }}
        >
          Phòng khám
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            px: { xs: "0px", sm: "48px" },
            gap: "32px",
          }}
        >
          {clinics.map((clinic, index) => (
            <Box
              key={index}
              sx={{
                width: { xs: "100%", sm: "420px" },
                display: "flex",
                flexDirection: "column",
                backgroundColor: "white",
                border: "1px solid #eee",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                p: "16px",
                gap: "16px",
                "&: hover": {
                  scale: "1.01",
                  transition: "all 0.3s ease-in-out",
                  boxShadow: "0 16px 32px rgba(0,0,0,0.12)",
                },
              }}
            >
              <Typography
                sx={{
                  color: "black",
                  fontSize: { xs: "12px", sm: "16px" },
                  fontWeight: "bold",
                }}
              >
                {clinic.name}
              </Typography>
              <Typography
                sx={{
                  color: "black",
                  fontSize: { xs: "12px", sm: "16px" },
                }}
              >
                Địa chỉ: {clinic.address}
              </Typography>
              <Typography
                sx={{
                  color: "black",
                  fontSize: { xs: "12px", sm: "16px" },
                }}
              >
                📞 {clinic.phone}
              </Typography>
              <Typography
                sx={{
                  color: "black",
                  fontSize: { xs: "12px", sm: "16px" },
                }}
              >
                🌐 {clinic.website}
              </Typography>
              <Button
                variant="contained"
                sx={{
                  height: { xs: "40px", sm: "auto" },
                  fontSize: { xs: "13px", sm: "16px" },
                  fontWeight: "medium",
                  backgroundColor: "rgb(83, 82, 237)",
                  "&:hover": {
                    backgroundColor: "rgb(72, 52, 212)",
                  },
                }}
              >
                Đặt lịch khám
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
