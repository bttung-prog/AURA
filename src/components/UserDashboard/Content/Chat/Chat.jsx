import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Chat() {
  return (
    <>
      <Helmet>
        <title>Chat</title>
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
          Chat với bác sĩ
        </Typography>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            backgroundColor: "white",
          }}
        >
          <Box
            sx={{
              width: "360px",
              backgroundColor: "#1C63C6",
            }}
          ></Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              borderRadius: "8px",
              backgroundColor: "white",
              boxShadow: "0 8px 24px rgb(28, 30, 33, 0.2)",
              m: "8px",
              gap: "8px",
            }}
          >
            <Box sx={{ color: "black" }}>dsadsad</Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
