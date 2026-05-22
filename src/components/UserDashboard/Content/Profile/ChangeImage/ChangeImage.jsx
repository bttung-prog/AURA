import { useState, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

export default function ChangeImage({ setChangeImage }) {
  // Trạng thái lưu trữ file được chọn và link preview ảnh
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Trạng thái kiểm soát khi người dùng đang kéo file đè lên khu vực dropzone
  const [isDragActive, setIsDragActive] = useState(false);

  // Ref để trigger thẻ input file ẩn khi click vào bất kỳ đâu trên vùng dropzone
  const fileInputRef = useRef(null);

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
    setChangeImage(false);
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
          width: { xs: "95%", sm: "800px" },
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
            Thay đổi ảnh đại diện
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setChangeImage(false)}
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
        {/* TRẠNG THÁI 1: CHƯA UPLOAD ẢNH (Vùng Kéo Thả & Chọn Tệp) */}
        {!selectedFile ? (
          <Box
            onClick={handleDropzoneClick}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            sx={{
              width: "100%",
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
                borderRadius: "50%",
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
                  Luu thay đổi
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="contained"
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
    </Box>
  );
}
