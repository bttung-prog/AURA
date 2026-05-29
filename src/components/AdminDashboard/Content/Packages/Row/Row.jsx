import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ModifyPackage from "./ModifyPackage/ModifyPackage";
import DeletePackage from "./DeletePackage/DeletePackage";

export default function Row({ pkg, onSuccess }) {
  const [openModifyPackage, setOpenModifyPackage] = useState(false);
  const [openDeletePackage, setOpenDeletePackage] = useState(false);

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
            width: { xs: "30px", sm: "40px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {pkg.id}
        </Typography>
        <Typography
          sx={{
            width: { xs: "120px", sm: "200px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {pkg.name}
        </Typography>
        <Typography
          sx={{
            width: { xs: "80px", sm: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {pkg.price}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", sm: "120px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {pkg.duration}
        </Typography>
        <Typography
          sx={{
            width: { xs: "100px", sm: "150px" },
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
          }}
        >
          {pkg.uploadCount}
        </Typography>
        <Box
          sx={{
            width: { xs: "150px", sm: "150px" },
            display: "flex",
            gap: "8px",
          }}
        >
          <Button
            variant="contained"
            size="small"
            onClick={() => setOpenModifyPackage(true)}
            startIcon={
              <EditIcon sx={{ width: "16px", height: "16px", mr: "-4px" }} />
            }
            sx={{
              backgroundColor: "#6772e5",
              borderRadius: "6px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#5469d4",
                boxShadow: "none",
              },
            }}
          >
            Sửa
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={() => setOpenDeletePackage(true)}
            startIcon={
              <DeleteIcon sx={{ width: "16px", height: "16px", mr: "-4px" }} />
            }
            sx={{
              backgroundColor: "#f44336",
              borderRadius: "6px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#d32f2f",
                boxShadow: "none",
              },
            }}
          >
            Xóa
          </Button>
        </Box>
      </Box>
      {openModifyPackage && (
        <ModifyPackage setOpen={setOpenModifyPackage} pkg={pkg} onSuccess={onSuccess} />
      )}
      {openDeletePackage && (
        <DeletePackage setOpen={setOpenDeletePackage} pkg={pkg} onSuccess={onSuccess} />
      )}
    </>
  );
}
