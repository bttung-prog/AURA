import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function Upload() {
  const clinics = [
    {
      name: "Phòng khám 1",
      address: "123 Đường A, Quận 1, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "phongkham1.com",
    },
    {
      name: "Phòng khám 2",
      address: "123 Đường B, Quận 2, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "phongkham2.com",
    },
    {
      name: "Phòng khám 3",
      address: "123 Đường C, Quận 3, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "phongkham3.com",
    },
    {
      name: "Phòng khám 4",
      address: "123 Đường D, Quận 4, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "phongkham4.com",
    },
    {
      name: "Phòng khám 5",
      address: "123 Đường E, Quận 5, Thành phố Hồ Chí Minh",
      phone: "0123456789",
      website: "phongkham5.com",
    },
  ];

  // Trạng thái lưu trữ phòng khám được chọn
  const [selectedClinic, setSelectedClinic] = useState(null);

  // Trạng thái lưu trữ file được chọn và link preview ảnh
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Trạng thái kiểm soát khi người dùng đang kéo file đè lên khu vực dropzone
  const [isDragActive, setIsDragActive] = useState(false);

  // Ref để trigger thẻ input file ẩn khi click vào bất kỳ đâu trên vùng dropzone
  const fileInputRef = useRef(null);

  // Hàm chuyển đổi kích thước ảnh từ Bytes sang định dạng dễ đọc (KB, MB)
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = 2; // lấy 2 chữ số thập phân
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };

  // Xử lý khi chọn file qua hộp thoại duyệt file truyền thống
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  // Xử lý logic đọc file và tạo link preview tạm thời
  const processFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      // Tạo URL tạm thời để hiển thị thumbnail ảnh
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      alert("Vui lòng tải lên tệp tin định dạng hình ảnh (PNG, JPG, JPEG)!");
    }
  };

  // Nhấp chuột vào vùng chứa để mở trình chọn file
  const handleDropzoneClick = () => {
    fileInputRef.current.click();
  };

  // Xử lý sự kiện kéo & thả ảnh (Drag & Drop)
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processFile(file);
    }
  };

  // Xử lý khi nhấn nút "Hủy"
  const handleCancel = () => {
    setSelectedFile(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview); // Giải phóng bộ nhớ RAM chứa URL tạm thời
      setImagePreview(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset giá trị thẻ input
    }
  };

  // Xử lý khi nhấn nút "Phân tích ngay"
  const handleAnalyze = () => {
    if (selectedFile) {
      alert(`Bắt đầu phân tích ảnh: ${selectedFile.name} cho ${selectedClinic.name}`);
      // Gọi API phân tích ảnh hoặc cập nhật state phân tích của bạn ở đây
    }
  };

  return (
    <>
      <Helmet>
        <title>Tải ảnh</title>
      </Helmet>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: "24px",
          gap: "8px",
        }}
      >
        {!selectedClinic ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              gap: "24px",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: "black",
                fontWeight: "bold",
                fontSize: { xs: "18px", sm: "24px" },
                textAlign: "center"
              }}
            >
              Chọn phòng khám để tải ảnh
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: "32px",
                justifyContent: "center"
              }}
            >
              {clinics.map((clinic, index) => (
                <Box
                  key={index}
                  onClick={() => setSelectedClinic(clinic)}
                  sx={{
                    width: { xs: "100%", sm: "420px" },
                    display: "flex",
                    flexDirection: "column",
                    backgroundColor: "white",
                    border: "1px solid #eee",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    p: "24px",
                    gap: "16px",
                    cursor: "pointer",
                    borderRadius: "12px",
                    "&:hover": {
                      scale: "1.02",
                      transition: "all 0.3s ease-in-out",
                      boxShadow: "0 16px 32px rgba(0,0,0,0.12)",
                      borderColor: "rgb(83, 82, 237)",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      color: "rgb(83, 82, 237)",
                      fontSize: { xs: "16px", sm: "20px" },
                      fontWeight: "bold",
                    }}
                  >
                    {clinic.name}
                  </Typography>
                  <Typography sx={{ color: "black", fontSize: "14px" }}>
                    Địa chỉ: {clinic.address}
                  </Typography>
                  <Typography sx={{ color: "black", fontSize: "14px" }}>
                    📞 {clinic.phone}
                  </Typography>
                  <Typography sx={{ color: "black", fontSize: "14px" }}>
                    🌐 {clinic.website}
                  </Typography>
                  <Button
                    variant="outlined"
                    sx={{
                      mt: "8px",
                      color: "rgb(83, 82, 237)",
                      borderColor: "rgb(83, 82, 237)",
                      textTransform: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Chọn phòng khám này
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>
        ) : (
          <>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "flex-start",
                mb: "16px",
              }}
            >
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => {
                  setSelectedClinic(null);
                  handleCancel();
                }}
                sx={{
                  color: "gray",
                  textTransform: "none",
                  fontWeight: "bold",
                  "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" }
                }}
              >
                Quay lại chọn phòng khám
              </Button>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                mb: "16px"
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  color: "black",
                  fontWeight: "bold",
                  fontSize: { xs: "15px", sm: "24px" },
                  textAlign: "center"
                }}
              >
                Tải ảnh cho <span style={{ color: "rgb(83, 82, 237)" }}>{selectedClinic.name}</span>
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "black",
                  fontSize: { xs: "13px", sm: "16px" },
                  textAlign: "center"
                }}
              >
                Vui lòng tải lên ảnh võng mạc để bắt đầu phân tích từ AI
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: "#3b5ae5ff",
                  fontWeight: "bold",
                  fontSize: { xs: "13px", sm: "16px" },
                }}
              >
                Lượt tải còn lại: 10
              </Typography>
            </Box>
            <Box
              sx={{
                width: "100%",
                flex: 1,
                display: "flex",
                justifyContent: "center",
              }}
            >
              {/* TRẠNG THÁI 1: CHƯA UPLOAD ẢNH (Vùng Kéo Thả & Chọn Tệp) */}
              {!selectedFile ? (
                <Box
                  onClick={handleDropzoneClick}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  sx={{
                    width: { xs: "100%", sm: "900px" },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    border: isDragActive
                      ? "2px dashed rgb(83, 82, 237)"
                      : "2px dashed #a0aec0",
                    borderRadius: "16px",
                    gap: "16px",
                    cursor: "pointer",
                    backgroundColor: isDragActive
                      ? "rgba(83, 82, 237, 0.04)"
                      : "rgba(0, 0, 0, 0.01)",
                    boxShadow: isDragActive
                      ? "0 0 16px rgba(83, 82, 237, 0.15)"
                      : "none",
                    transition: "all 0.25s ease-in-out",
                    p: "20px",
                    "&:hover": {
                      borderColor: "rgb(83, 82, 237)",
                      backgroundColor: "rgba(83, 82, 237, 0.02)",
                      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                    },
                  }}
                >
                  {/* Input file ẩn phục vụ việc click chọn tệp */}
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                  <CloudUploadOutlinedIcon
                    sx={{
                      width: { xs: "48px", sm: "64px" },
                      height: { xs: "48px", sm: "64px" },
                      color: isDragActive ? "rgb(83, 82, 237)" : "#718096",
                      transition: "color 0.25s ease",
                    }}
                  />
                  <Typography
                    sx={{
                      color: "black",
                      fontSize: { xs: "16px", sm: "20px" },
                      fontWeight: "bold",
                      textAlign: "center",
                    }}
                  >
                    {isDragActive
                      ? "Thả ảnh tại đây để tải lên"
                      : "Kéo thả ảnh vào đây hoặc"}
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "rgb(83, 82, 237)",
                      color: "#FFFFFF",
                      fontWeight: "bold",
                      textTransform: "none",
                      px: "24px",
                      py: "8px",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px rgba(83, 82, 237, 0.2)",
                      "&:hover": {
                        backgroundColor: "rgb(63, 62, 207)",
                      },
                    }}
                  >
                    Chọn tệp
                  </Button>
                  <Typography
                    sx={{
                      color: "gray",
                      fontSize: { xs: "12px", sm: "14px" },
                      textAlign: "center",
                    }}
                  >
                    Hỗ trợ ảnh có định dạng JPG, PNG (tối đa 10MB)
                  </Typography>
                </Box>
              ) : (
                // TRẠNG THÁI 2: ĐÃ CÓ ẢNH (Hiển thị thông tin file & Action Buttons)
                <Box
                  sx={{
                    width: { xs: "100%", sm: "800px" },
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "center", sm: "flex-start" },
                    gap: "20px",
                    p: "24px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    boxShadow:
                      "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
                    backgroundColor: "#ffffff",
                    transition: "all 0.3s ease",
                  }}
                >
                  {/* Hình thu nhỏ thực tế của ảnh võng mạc tải lên */}
                  <Box
                    component="img"
                    src={imagePreview}
                    alt="Retinal Preview"
                    sx={{
                      width: "128px",
                      height: "128px",
                      borderRadius: "12px",
                      objectFit: "cover",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Box
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      width: "100%",
                    }}
                  >
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <Typography
                        sx={{
                          color: "black",
                          fontSize: { xs: "14px", sm: "16px" },
                          fontWeight: "bold",
                          wordBreak: "break-all",
                        }}
                      >
                        Tên ảnh: {selectedFile.name}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#718096",
                          fontSize: { xs: "13px", sm: "15px" },
                        }}
                      >
                        Kích thước: {formatFileSize(selectedFile.size)}
                      </Typography>
                    </Box>
                    {/* Nhóm nút hành động */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: "12px",
                        mt: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <Button
                        variant="contained"
                        onClick={handleAnalyze}
                        sx={{
                          backgroundColor: "rgb(83, 82, 237)",
                          color: "#FFFFFF",
                          fontWeight: "bold",
                          textTransform: "none",
                          px: "20px",
                          borderRadius: "8px",
                          "&:hover": {
                            backgroundColor: "rgb(63, 62, 207)",
                          },
                        }}
                      >
                        Phân tích ngay
                      </Button>
                      <Button
                        variant="contained"
                        onClick={handleCancel}
                        sx={{
                          backgroundColor: "rgb(255, 94, 59)",
                          color: "#FFFFFF",
                          fontWeight: "bold",
                          textTransform: "none",
                          px: "20px",
                          borderRadius: "8px",
                          "&:hover": {
                            backgroundColor: "rgb(235, 74, 39)",
                          },
                        }}
                      >
                        Hủy
                      </Button>
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </>
        )}
      </Box>
    </>
  );
}
