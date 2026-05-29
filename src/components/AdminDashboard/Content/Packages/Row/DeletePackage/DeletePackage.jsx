import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";

export default function DeletePackage({ setOpen, pkg, onSuccess }) {
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/packages/${pkg.id}`);
      alert("Xóa gói khám thành công!");
      setOpen(false);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi xóa gói khám.");
    }
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        bgcolor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: { xs: "95%", sm: "500px" },
          display: "flex",
          flexDirection: "column",
          bgcolor: "rgb(255, 255, 250)",
          boxShadow: "24px",
          gap: "16px",
          p: "24px",
          borderRadius: "16px",
          overflow: "hidden",
          overflowY: "auto",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 1000,
            backgroundColor: "rgb(255, 255, 250)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "18px", sm: "24px" },
              fontWeight: "bold",
              color: "black",
            }}
          >
            Xác nhận xóa gói khám
          </Typography>
          <Button
            onClick={() => setOpen(false)}
            variant="outlined"
            sx={{
              color: "black",
              border: "0.5px solid #e0e0e0",
              fontSize: "16px",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#e0e0e0",
              },
            }}
          >
            Đóng
          </Button>
        </Box>
        <Typography
          sx={{
            fontSize: "16px",
            color: "black",
            mt: 1,
            mb: 2,
          }}
        >
          Bạn có chắc chắn muốn xóa gói khám <strong>{pkg.name}</strong> này
          không?
        </Typography>
        <Box sx={{ display: "flex", gap: "16px", justifyContent: "flex-end" }}>
          <Button
            onClick={() => setOpen(false)}
            variant="outlined"
            sx={{
              color: "black",
              border: "0.5px solid #e0e0e0",
              fontSize: "16px",
              fontWeight: "bold",
              width: { xs: "50%", sm: "150px" },
              "&:hover": {
                backgroundColor: "#e0e0e0",
              },
            }}
          >
            Hủy
          </Button>
          <Button
            variant="contained"
            onClick={handleDelete}
            sx={{
              width: { xs: "50%", sm: "150px" },
              height: { xs: "40px", sm: "auto" },
              fontSize: { xs: "13px", sm: "16px" },
              fontWeight: "medium",
              backgroundColor: "rgba(4, 123, 66, 1)",
              "&:hover": {
                backgroundColor: "#035930",
              },
            }}
          >
            Xác nhận
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
