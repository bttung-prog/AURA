import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Detail from "./Detail/Detail";

export default function Row({ account }) {
  const [selectedAccount, setSelectedAccount] = useState(null);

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
            width: { xs: "30px", md: "40px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {account.id}
        </Typography>
        <Typography
          sx={{
            width: { xs: "70px", md: "220px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {account.email}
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
          {account.name}
        </Typography>
        <Typography
          sx={{
            width: { xs: "60px", md: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {account.role}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", md: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {account.createdAt}
        </Typography>
        <Typography
          sx={{
            width: { xs: "90px", md: "130px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: account.isVerify ? "green" : "#daa90aff",
          }}
        >
          {account.isVerify ? "Đã xác thực" : "Chưa xác thực"}
        </Typography>
        <Typography
          onClick={() => setSelectedAccount(account)}
          sx={{
            width: { xs: "70px", md: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: "rgb(83, 82, 237)",
            "&:hover": {
              color: "rgb(72, 52, 212)",
              cursor: "pointer",
            },
          }}
        >
          Chi tiết
        </Typography>
      </Box>
      {selectedAccount && (
        <Detail
          account={selectedAccount}
          setSelectedAccount={setSelectedAccount}
        />
      )}
    </>
  );
}
