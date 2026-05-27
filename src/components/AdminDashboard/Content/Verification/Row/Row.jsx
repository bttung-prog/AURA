import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ButtonBase from "@mui/material/ButtonBase";

export default function Row({ verificationAccount }) {
  return (
    <>
      <Box
        sx={{
          height: "55px",
          display: "flex",
          alignItems: "center",
          border: "0.5px solid #e0e0e0",
          px: { xs: "4px", sm: "24px" },
          "&:hover": {
            backgroundColor: "rgb(245, 246, 250)",
          },
        }}
      >
        <Typography
          sx={{
            width: { xs: "120px", md: "200px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {verificationAccount.email}
        </Typography>
        <Typography
          sx={{
            width: { xs: "70px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {verificationAccount.name}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {verificationAccount.role}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {verificationAccount.date}
        </Typography>
        <Box
          sx={{
            width: { xs: "150px", md: "200px" },
            display: "flex",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <ButtonBase
            sx={{
              width: "100%",
              height: "32px",
              display: "flex",
              justifyContent: "center",
              borderRadius: "4px",
              backgroundColor: "#047b42",
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
              }}
            >
              ✅ Xác thực
            </Typography>
          </ButtonBase>
          <ButtonBase
            sx={{
              width: "100%",
              height: "32px",
              display: "flex",
              justifyContent: "center",
              borderRadius: "4px",
              backgroundColor: "#c63428",
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
              }}
            >
              ❌ Từ chối
            </Typography>
          </ButtonBase>
        </Box>
      </Box>
    </>
  );
}
