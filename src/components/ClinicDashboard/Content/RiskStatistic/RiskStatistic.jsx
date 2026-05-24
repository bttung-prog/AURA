import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function RiskStatistic() {
  return (
    <>
      <Helmet>
        <title>Thống kê rủi ro</title>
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
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: "48px", sm: "0px" },
          }}
        >
          <Box
            sx={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              borderLeft: "5px solid rgb(239, 68, 68)",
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
              Rủi ro cao
            </Typography>
            <Typography
              sx={{
                color: "#ef4444",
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
              backgroundColor: "rgba(245, 158, 11, 0.1)",
              borderLeft: "5px solid rgb(245, 158, 11)",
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
              Rủi ro trung bình
            </Typography>
            <Typography
              sx={{
                color: "#f59e0b",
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
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              borderLeft: "5px solid rgba(16, 185, 129)",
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
              Rủi ro thấp
            </Typography>
            <Typography
              sx={{
                color: "#10b981",
                fontSize: { xs: "16px", sm: "24px" },
                fontWeight: "bold",
              }}
            >
              0
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}
