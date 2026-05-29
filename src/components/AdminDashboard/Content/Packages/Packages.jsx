import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Row from "./Row/Row";
import AddPackage from "./AddPackage/AddPackage";
import axios from "axios";

export default function Packages() {
  const [openAddPackage, setOpenAddPackage] = useState(false);
  const [pkgs, setPkgs] = useState([]);

  const fetchPackages = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/packages");
      const mappedPkgs = response.data.map((p) => ({
        id: p._id,
        name: p.name,
        price: p.price,
        duration: p.expiry,
        uploadCount: p.max_uploads,
      }));
      setPkgs(mappedPkgs);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <>
      <Helmet>
        <title>Quản Lý Gói Khám</title>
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
            Quản Lý Gói Khám
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenAddPackage(true)}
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
            Thêm Gói Khám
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
                width: { xs: "30px", sm: "40px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              ID
            </Typography>
            <Typography
              sx={{
                width: { xs: "120px", sm: "200px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Tên Gói
            </Typography>
            <Typography
              sx={{
                width: { xs: "80px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Giá Tiền (VND)
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "120px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hạn (Ngày)
            </Typography>
            <Typography
              sx={{
                width: { xs: "100px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Số Lần Upload
            </Typography>
            <Typography
              sx={{
                width: { xs: "150px", sm: "150px" },
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: "bold",
              }}
            >
              Hành Động
            </Typography>
          </Box>
          {pkgs.map((pkg) => (
            <Row key={pkg.id} pkg={pkg} onSuccess={fetchPackages} />
          ))}
        </Box>
      </Box>
      {openAddPackage && <AddPackage setOpen={setOpenAddPackage} onSuccess={fetchPackages} />}
    </>
  );
}
